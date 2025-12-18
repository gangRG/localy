import React from 'react';
import { motion } from 'motion/react';

interface TimePickerProps {
    selectedTime: string;
    onTimeSelect: (time: string) => void;
}

export function TimePicker({ selectedTime, onTimeSelect }: TimePickerProps) {
    const hours = Array.from({ length: 24 }, (_, i) => i);
    const minutes = ['00', '30'];

    const times = hours.flatMap(hour =>
        minutes.map(minute => {
            const h = hour.toString().padStart(2, '0');
            const period = hour < 12 ? '오전' : '오후';
            const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
            return {
                value: `${h}:${minute}`,
                label: `${period} ${displayHour}:${minute}`
            };
        })
    );

    return (
        <div style={{
            maxHeight: '300px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px'
        }}>
            {times.map(time => (
                <motion.button
                    key={time.value}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onTimeSelect(time.value)}
                    style={{
                        padding: '12px 16px',
                        borderRadius: '8px',
                        border: selectedTime === time.value ? '2px solid #2D8B5F' : '1px solid #e0e0e0',
                        backgroundColor: selectedTime === time.value ? '#E8F5E9' : 'white',
                        color: selectedTime === time.value ? '#2D8B5F' : '#333',
                        fontSize: '15px',
                        fontWeight: selectedTime === time.value ? '600' : '400',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        textAlign: 'left'
                    }}
                >
                    {time.label}
                </motion.button>
            ))}
        </div>
    );
}
