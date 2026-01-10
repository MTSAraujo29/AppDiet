import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';
import { Flame, Beef, Wheat, Droplet } from 'lucide-react-native';

export default function NutritionalCard({ data }) {
    if (!data) return null;

    return (
        <BlurView intensity={20} tint="dark" style={styles.card}>
            <Text style={styles.title}>{data.nome}</Text>
            <Text style={styles.portion}>Porção: {data.porcao}</Text>

            <View style={styles.row}>
                <View style={styles.item}>
                    <Flame color="#FF6B6B" size={24} />
                    <Text style={styles.value}>{data.calorias}</Text>
                    <Text style={styles.label}>Kcal</Text>
                </View>
                <View style={styles.item}>
                    <Beef color="#4ECDC4" size={24} />
                    <Text style={styles.value}>{data.proteinas}</Text>
                    <Text style={styles.label}>Prot</Text>
                </View>
                <View style={styles.item}>
                    <Wheat color="#FFE66D" size={24} />
                    <Text style={styles.value}>{data.carboidratos}</Text>
                    <Text style={styles.label}>Carb</Text>
                </View>
                <View style={styles.item}>
                    <Droplet color="#1A535C" size={24} />
                    <Text style={styles.value}>{data.gorduras}</Text>
                    <Text style={styles.label}>Gord</Text>
                </View>
            </View>

            <View style={styles.divider} />

            <Text style={styles.tipLabel}>Dica do Nutri:</Text>
            <Text style={styles.tip}>{data.dicas}</Text>
        </BlurView>
    );
}

const styles = StyleSheet.create({
    card: {
        width: '100%',
        padding: 20,
        borderRadius: 20,
        overflow: 'hidden',
        marginTop: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#fff',
        textAlign: 'center',
        marginBottom: 5,
    },
    portion: {
        fontSize: 14,
        color: '#ccc',
        textAlign: 'center',
        marginBottom: 20,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    item: {
        alignItems: 'center',
    },
    value: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
        marginTop: 5,
    },
    label: {
        fontSize: 12,
        color: '#ddd',
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.1)',
        marginBottom: 15,
    },
    tipLabel: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#4ECDC4',
        marginBottom: 5,
    },
    tip: {
        fontSize: 14,
        color: '#fff',
        fontStyle: 'italic',
        lineHeight: 20,
    },
});
