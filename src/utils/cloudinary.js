import api from './api';

export const uploadImage = async (file) => {
    try {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', 'ml_default'); // You can change this to your upload preset

        // making API request//
        const response = await api.post('/upload', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        // returning the Image URL

        return response.data.url;
    } catch (error) {
        console.error('Error uploading image:', error);
        throw error;
    }
}; 