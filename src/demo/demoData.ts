import type { DiagramData } from '../types';

export const demoData: DiagramData = {
  categories: [
    {
      id: 'cat1',
      name: 'Category A',
      experiences: [
        {
          id: 'exp1',
          name: 'Experience A1',
          items: [
            { id: 'item1', name: 'Item A1-1', value: 12 },
            { id: 'item2', name: 'Item A1-2', value: 7 }
          ]
        },
        {
          id: 'exp2',
          name: 'Experience A2',
          items: []
        }
      ]
    },
    {
      id: 'cat2',
      name: 'Category B',
      experiences: [
        {
          id: 'exp3',
          name: 'Experience B1',
          items: [{ id: 'item3', name: 'Item B1-1', value: 20 }]
        }
      ]
    }
  ]
};
