export type ResourceType = 'Red' | 'Sistemas' | 'Correo' | 'Cámaras' | 'Impresoras' | 'Carpetas compartidas';
export type Criticality = 'Alta' | 'Media' | 'Baja';

export interface Resource {
  id: number;
  name: string;
  clientId: number;
  clientName: string;
  type: ResourceType;
  crit: Criticality;
}