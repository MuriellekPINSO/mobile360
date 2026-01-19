// TODO: Panorama Service
// This file will contain API calls for:
// - Get list of panoramas
// - Get single panorama
// - Create panorama
// - Update panorama
// - Delete panorama
// - Search panoramas
// - Generate share links
// - Export panorama

export const panoramaService = {
  getPanoramas: async (page: number = 1) => {
    // TODO: Implement API call
    console.log('Get panoramas - Page:', page);
    return [];
  },
  
  getPanorama: async (id: string) => {
    // TODO: Implement API call
    console.log('Get panorama:', id);
  },
  
  createPanorama: async (data: any) => {
    // TODO: Implement API call with FormData
    console.log('Create panorama');
  },
};
