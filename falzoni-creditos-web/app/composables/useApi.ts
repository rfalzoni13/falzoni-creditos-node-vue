export const useApi = async (url: string) => {
    try {
        const response: any = await $fetch(url);
        return response;
    } catch (err) {
        console.error('API fetch error:', err);
    }
}
