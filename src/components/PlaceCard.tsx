import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, ExternalLink, Star, Clock, Phone } from 'lucide-react';

interface Place {
    name: string;
    address: string;
    lat: number;
    lng: number;
    tags?: string[];
    google_maps_url?: string;
    rating?: number;
    opening_hours?: string;
    phone?: string;
}

interface PlaceCardProps {
    place: Place;
    onClick: (placeWithCoords: Place) => void;
}

export function PlaceCard({ place, onClick }: PlaceCardProps) {
    const [placeDetails, setPlaceDetails] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(false);

    // Places API 검색 제거 (더 이상 사용 불가)
    // 백엔드에서 좌표를 미리 제공해야 함
    useEffect(() => {
        // 아무것도 하지 않음
    }, [place.name, place.lat, place.lng]);

    // 표시할 정보 결정 (placeDetails 없이 place 값만 사용)
    const displayName = place.name;
    const displayAddress = place.address || '주소 정보 없음';
    const displayRating = place.rating;
    const displayPhone = place.phone;
    const isOpen = undefined;

    return (
        <motion.div
            whileHover={{ scale: 1.02, boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)' }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
                // place 값 그대로 전달
                onClick(place);
            }}
            style={{
                padding: '12px 16px',
                borderRadius: '12px',
                border: '1px solid #e0e0e0',
                backgroundColor: 'white',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px'
            }}
        >
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                flex: 1
            }}>
                <MapPin size={18} color="#2D8B5F" />
                <span style={{
                    fontSize: '15px',
                    fontWeight: '600',
                    color: '#333'
                }}>
                    {displayName}
                </span>
            </div>

            <ExternalLink size={18} color="#2D8B5F" />
        </motion.div>
    );
}
