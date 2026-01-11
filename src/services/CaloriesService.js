import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@daily_calories_stats';

export const getDailyStats = async () => {
    try {
        const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
        const today = new Date().toDateString();

        if (jsonValue != null) {
            const data = JSON.parse(jsonValue);
            // Verifica se é o mesmo dia
            if (data.date === today) {
                return data.totalCalories;
            }
        }

        // Se não houver dados ou for outro dia, reseta
        // Não salvamos o reset imediatamente aqui para evitar writes desnecessários em reads,
        // mas retornamos 0. O próximo addCalories vai sobrescrever com a data nova.
        return 0;
    } catch (e) {
        console.error("Erro ao ler calorias:", e);
        return 0;
    }
};

export const addCalories = async (calories) => {
    try {
        if (!calories || isNaN(calories)) return await getDailyStats();

        const currentTotal = await getDailyStats();
        const today = new Date().toDateString();
        const newTotal = currentTotal + Number(calories);

        const data = {
            date: today,
            totalCalories: newTotal
        };

        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        return newTotal;
    } catch (e) {
        console.error("Erro ao salvar calorias:", e);
        throw e;
    }
};

export const clearDailyStats = async () => {
    try {
        await AsyncStorage.removeItem(STORAGE_KEY);
        return 0;
    } catch (e) {
        console.error(e);
    }
}
