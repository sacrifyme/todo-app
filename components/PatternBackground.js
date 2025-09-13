import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

const ICON_SIZE = 120;
const SPACING_X = 100;
const SPACING_Y = 100;
const X_OFFSET = 50;
const Y_OFFSET = 50;

const PatternBackground = ({ status }) => {
    const patternConfig = {
        'In progress': { icon: 'cog-outline', color: '#db8e28ad' },
        'Completed': { icon: 'checkmark-done-outline', color: '#2ac21c91' },
        'Cancelled': { icon: 'close-outline', color: '#b600007e' },
    };

    const config = patternConfig[status];
    if (!config) return null;

    const icons = [];
    const numCols = Math.ceil(width / SPACING_X) + 1;
    const numRows = Math.ceil(height / SPACING_Y) + 1;

    for (let row = 0; row < numRows; row++) {
        for (let col = 0; col < numCols; col++) {
            const key = `${row}-${col}`;
            
            const offsetX = (row % 2 === 0) ? 0 : X_OFFSET; 
            const offsetY = (col % 2 === 0) ? 0 : Y_OFFSET;

            const style = {
                position: 'absolute',
                top: row * SPACING_Y + offsetY - (ICON_SIZE / 2),
                left: col * SPACING_X + offsetX - (ICON_SIZE / 2),
            };

            icons.push(
                <Ionicons
                    key={key}
                    name={config.icon}
                    size={ICON_SIZE}
                    color={config.color}
                    style={style}
                />
            );
        }
    }

    return <View style={styles.patternContainer}>{icons}</View>;
};

const styles = StyleSheet.create({
    patternContainer: {
        ...StyleSheet.absoluteFillObject,
        zIndex: -1,
        overflow: 'hidden',
    },
});

export default PatternBackground;