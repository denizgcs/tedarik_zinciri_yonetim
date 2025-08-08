
import React, { useState, useMemo } from 'react';
import { useData } from '../../hooks/useData';
import { FolderKanban, Edit } from 'lucide-react';
import { Project } from '../../types';
import ProjectFormModal from '../../components/ProjectFormModal';

const SpecialistProjectManagement: React.FC = () => {
    const { projects, authUser, updateProject } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);

    const handleOpenModal = (project: Project) => {
        setEditingProject(project);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingProject(null);
    };

    const handleSaveProject = (projectData: Omit<Project, 'id' | 'companyId'> & { companyId?: string }) => {
        if (editingProject) {
            updateProject(editingProject.id, projectData);
        }
        handleCloseModal();
    };

    const myProjects = useMemo(() => {
        if (!authUser || !authUser.projectIds) return [];
        return projects.filter(p => authUser.projectIds!.includes(p.id));
    }, [projects, authUser]);

    return (
        <>
            {isModalOpen && editingProject && (
                <ProjectFormModal
                    isOpen={isModalOpen}
                    onClose={handleCloseModal}
                    onSave={handleSaveProject}
                    projectToEdit={editingProject}
                />
            )}
            <div className="space-y-6">
                <div className="flex items-center gap-4">
                    <FolderKanban className="w-8 h-8 text-primary-600" />
                    <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Proje Yönetimi</h1>
                </div>
                 <p className="text-slate-600 dark:text-slate-400">Size atanmış projelerin tedarikçilerini ve ürünlerini yönetin.</p>

                <div className="space-y-4">
                    {myProjects.map(project => (
                        <div key={project.id} className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6 animate-fade-in flex justify-between items-center">
                            <div>
                                <h2 className="text-xl font-bold text-primary-700 dark:text-primary-300">{project.name}</h2>
                                <p className="text-sm text-slate-500">
                                    {project.supplierIds.length} Tedarikçi, {project.productIds.length} Ürün
                                </p>
                            </div>
                            <button onClick={() => handleOpenModal(project)} className="flex items-center gap-2 text-sm bg-slate-200 dark:bg-slate-700 px-3 py-1.5 rounded-md hover:bg-slate-300 dark:hover:bg-slate-600">
                                <Edit className="w-4 h-4" />
                                Yönet
                            </button>
                        </div>
                    ))}
                    {myProjects.length === 0 && (
                         <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-lg shadow-md">
                            <h2 className="text-2xl font-semibold text-slate-600 dark:text-slate-300">Henüz Bir Projeye Atanmadınız</h2>
                            <p className="text-slate-500 dark:text-slate-400 mt-2">Yöneticiniz sizi bir projeye atadığında burada görebilirsiniz.</p>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default SpecialistProjectManagement;
