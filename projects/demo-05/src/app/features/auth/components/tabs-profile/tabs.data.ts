import { Tab01Basic } from '../tab-01-basic/tab-01-basic';
import { Tab02Physical } from '../tab-02-physical/tab-02-physical';
import { Tab03Personal } from '../tab-03-personal/tab-03-personal';
import { Tab04Professional } from '../tab-04-professional/tab-04-professional';
import { Tab05Financial } from '../tab-05-financial/tab-05-financial';

interface TabItem {
  id: string;
  label: string;
  component:
    | typeof Tab01Basic
    | typeof Tab02Physical
    | typeof Tab03Personal
    | typeof Tab04Professional
    | typeof Tab05Financial;
}

export const TABS: TabItem[] = [
  {
    id: 'basic',
    label: 'Básicos',
    component: Tab01Basic,
  },
  {
    id: 'physical',
    label: 'Físico',
    component: Tab02Physical,
  },
  {
    id: 'personal',
    label: 'Personal',
    component: Tab03Personal,
  },
  {
    id: 'professional',
    label: 'Trabajo',
    component: Tab04Professional,
  },
  {
    id: 'financial',
    label: 'Finanzas',
    component: Tab05Financial,
  },
];
