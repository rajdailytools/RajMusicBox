export type AdsterraBannerFormat = '160x300' | '160x600' | '300x250' | '320x50';
export type AdsterraUnitFormat = AdsterraBannerFormat | 'native';

export interface AdsterraIframeUnitConfig {
  id: AdsterraBannerFormat;
  type: 'iframe';
  key: string;
  width: number;
  height: number;
  scriptSrc: string;
  enabled: boolean;
}

export interface AdsterraNativeUnitConfig {
  id: 'native';
  type: 'native';
  key: string;
  containerId: string;
  scriptSrc: string;
  enabled: boolean;
}

export const ADSTERRA_UNITS: {
  '160x300': AdsterraIframeUnitConfig;
  '160x600': AdsterraIframeUnitConfig;
  '300x250': AdsterraIframeUnitConfig;
  '320x50': AdsterraIframeUnitConfig;
  native: AdsterraNativeUnitConfig;
} = {
  '160x300': {
    id: '160x300',
    type: 'iframe',
    key: '52e04b42ea0db2726bb47058a6ab5355',
    width: 160,
    height: 300,
    scriptSrc: 'https://bauval.org/22/52e04b42ea0db2726bb47058a6ab5355',
    enabled: true,
  },
  // Kept disabled initially per placement strategy; enable only if a spacious 600px sidebar is introduced.
  '160x600': {
    id: '160x600',
    type: 'iframe',
    key: '89a7045995c753523c38bed24205a1a0',
    width: 160,
    height: 600,
    scriptSrc: 'https://bauval.org/22/89a7045995c753523c38bed24205a1a0',
    enabled: false,
  },
  '300x250': {
    id: '300x250',
    type: 'iframe',
    key: '6d98119afddadb7378d6ef6b1c71ef4b',
    width: 300,
    height: 250,
    scriptSrc: 'https://bauval.org/22/6d98119afddadb7378d6ef6b1c71ef4b',
    enabled: true,
  },
  '320x50': {
    id: '320x50',
    type: 'iframe',
    key: '373511a1a819337f4767fa7b63724a17',
    width: 320,
    height: 50,
    scriptSrc: 'https://bauval.org/22/373511a1a819337f4767fa7b63724a17',
    enabled: true,
  },
  native: {
    id: 'native',
    type: 'native',
    key: '369c0c3c09f0fd98479062ec82e06a45',
    containerId: 'container-369c0c3c09f0fd98479062ec82e06a45',
    scriptSrc: 'https://bauval.org/21/369c0c3c09f0fd98479062ec82e06a45',
    enabled: true,
  },
};
