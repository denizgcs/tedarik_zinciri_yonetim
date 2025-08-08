

import React, { useState, useMemo } from 'react';
import { useData } from '../../hooks/useData';
import { FolderKanban, PlusCircle, Edit, Package, Users } from 'lucide-react';
import { Role } from '../../constants';
import { Project } from '../../types';
import ProjectFormModal from '../../components/ProjectFormModal';

const AdminProjectManagement: React.FC = () => {
    const { projects, users, authUser, products, addProject, updateProject } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);

    const handleOpenModal = (project: Project | null) => {
        setEditingProject(project);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingProject(null);
    };

    const handleSaveProject = (projectData: Omit<Project, 'id' | 'companyId'> & { companyId?: string }) => {
        if (editingProject) {
            // Update existing project
            updateProject(editingProject.id, projectData);
        } else {
            // Add new project
            if (!projectData.companyId) {
                alert("Yeni proje oluşturmak için bir şirket seçilmelidir.");
                return;
            }
            addProject({
                name: projectData.name,
                companyId: projectData.companyId,
                assignedUserIds: projectData.assignedUserIds,
                supplierIds: projectData.supplierIds,
                productIds: projectData.productIds
            });
        }
        handleCloseModal();
    };

    const projectsToDisplay = useMemo(() => {
        if (!authUser) return [];
        if (authUser.role === Role.Yonetici) {
            return projects.filter(p => p.companyId === authUser.companyId);
        }
        return projects;
    }, [projects, authUser]);
    
    const getEntityName = (id: string, type: 'user' | 'product') => {
        if (type === 'user') {
            return users.find(u => u.id === id)?.name || id.substring(0, 5);
        }
        return products.find(p => p.id === id)?.name || id.substring(0, 5);
    };

    return (
        <>
            {isModalOpen && (
                <ProjectFormModal
                    isOpen={isModalOpen}
                    onClose={handleCloseModal}
                    onSave={handleSaveProject}
                    projectToEdit={editingProject}
                />
            )}
            <div className="space-y-6">
                <div className="flex items-center justify-between flex-wrap gap-4">
                    <div className="flex items-center gap-4">
                        <FolderKanban className="w-8 h-8 text-primary-600" />
                        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Proje Yönetimi</h1>
                    </div>
                    {authUser?.role === Role.Yonetici && (
                        <button
                            onClick={() => handleOpenModal(null)}
                            className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-all transform hover:-translate-y-0.5 shadow-md hover:shadow-lg"
                        >
                            <PlusCircle className="w-5 h-5" />
                            Yeni Proje
                        </button>
                    )}
                </div>

                <div className="space-y-4">
                    {projectsToDisplay.map(project => (
                        <div key={project.id} className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6 animate-fade-in transition-all hover:shadow-lg">
                            <div className="flex justify-between items-start">
                                <h2 className="text-xl font-bold text-primary-700 dark:text-primary-300 mb-4">{project.name}</h2>
                                <button onClick={() => handleOpenModal(project)} className="flex items-center gap-2 text-sm bg-slate-200 dark:bg-slate-700 px-3 py-1.5 rounded-md hover:bg-slate-300 dark:hover:bg-slate-600">
                                    <Edit className="w-4 h-4"/>
                                    Düzenle
                                </button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div>
                                    <h3 className="font-semibold flex items-center gap-2 mb-2"><Users /> Atanmış Tedarikçiler ({project.supplierIds.length})</h3>
                                    <div className="flex flex-wrap gap-1">
                                        {project.supplierIds.map(id => (
                                            <span key={id} className="text-xs bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300 px-2 py-1 rounded-full">{users.find(u => u.id === id)?.companyName || 'Bilinmeyen'}</span>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <h3 className="font-semibold flex items-center gap-2 mb-2"><Package /> Atanmış Ürünler ({project.productIds.length})</h3>
                                     <div className="flex flex-wrap gap-1">
                                        {project.productIds.slice(0, 5).map(id => (
                                            <span key={id} className="text-xs bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 px-2 py-1 rounded-full">{getEntityName(id, 'product')}</span>
                                        ))}
                                        {project.productIds.length > 5 && <span className="text-xs font-bold">...</span>}
                                    </div>
                                </div>
                                 <div>
                                    <h3 className="font-semibold flex items-center gap-2 mb-2"><Users /> Atanmış Uzmanlar ({project.assignedUserIds.length})</h3>
                                     <div className="flex flex-wrap gap-1">
                                        {project.assignedUserIds.map(id => (
                                            <span key={id} className="text-xs bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300 px-2 py-1 rounded-full">{getEntityName(id, 'user')}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default AdminProjectManagement;