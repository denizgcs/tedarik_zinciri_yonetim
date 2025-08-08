

import { useMemo } from 'react';
import { useData } from './useData';
import { OrderStatus } from '../constants';
import { Product } from '../types';

export const useProjectInventory = (activeProjectId: string | null) => {
    const { orders, projects, products, inventoryAdjustments } = useData();

    const projectInventory = useMemo(() => {
        if (!activeProjectId) return [];

        const myProject = projects.find(p => p.id === activeProjectId);
        if (!myProject) return [];

        // 1. Start with all products assigned to the project for a complete view
        const projectProducts = products.filter(p => myProject.productIds.includes(p.id));

        // 2. Calculate delivered quantities from orders
        const deliveredQuantities = new Map<string, number>();
        orders
            .filter(o => o.projectId === activeProjectId && o.status === OrderStatus.Delivered)
            .flatMap(o => o.items)
            .forEach(item => {
                const productId = item.product.id;
                deliveredQuantities.set(productId, (deliveredQuantities.get(productId) || 0) + item.quantity);
            });

        // 3. Calculate total manual adjustments
        const adjustmentQuantities = new Map<string, number>();
        inventoryAdjustments
            .filter(adj => adj.projectId === activeProjectId)
            .forEach(adj => {
                adjustmentQuantities.set(adj.productId, (adjustmentQuantities.get(adj.productId) || 0) + adj.quantity);
            });

        // 4. Combine everything for a final inventory list
        return projectProducts.map(product => {
            const delivered = deliveredQuantities.get(product.id) || 0;
            const adjusted = adjustmentQuantities.get(product.id) || 0;
            const currentStock = delivered + adjusted;
            return {
                product,
                quantity: currentStock,
            };
        });
    }, [activeProjectId, projects, products, orders, inventoryAdjustments]);

    return projectInventory;
};