import { useState, useEffect } from 'react';

export type DeviceType = 'mobile' | 'tablet' | 'laptop' | 'desktop';
export type Orientation = 'portrait' | 'landscape';

interface ResponsiveState {
    deviceType: DeviceType;
    orientation: Orientation;
    isMobile: boolean;
    isTablet: boolean;
    isLaptop: boolean;
    isDesktop: boolean;
    isTouchDevice: boolean;
    width: number;
    height: number;
}

const BREAKPOINTS = {
    mobile: 640,
    tablet: 1024,
    laptop: 1440,
};

function getDeviceType(width: number): DeviceType {
    if (width < BREAKPOINTS.mobile) return 'mobile';
    if (width < BREAKPOINTS.tablet) return 'tablet';
    if (width < BREAKPOINTS.laptop) return 'laptop';
    return 'desktop';
}

function getOrientation(width: number, height: number): Orientation {
    return width > height ? 'landscape' : 'portrait';
}

export function useResponsive(): ResponsiveState {
    const [state, setState] = useState<ResponsiveState>(() => {
        const width = typeof window !== 'undefined' ? window.innerWidth : 1024;
        const height = typeof window !== 'undefined' ? window.innerHeight : 768;
        const deviceType = getDeviceType(width);

        return {
            deviceType,
            orientation: getOrientation(width, height),
            isMobile: deviceType === 'mobile',
            isTablet: deviceType === 'tablet',
            isLaptop: deviceType === 'laptop',
            isDesktop: deviceType === 'desktop',
            isTouchDevice: typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0),
            width,
            height,
        };
    });

    useEffect(() => {
        const handleResize = () => {
            const width = window.innerWidth;
            const height = window.innerHeight;
            const deviceType = getDeviceType(width);

            setState({
                deviceType,
                orientation: getOrientation(width, height),
                isMobile: deviceType === 'mobile',
                isTablet: deviceType === 'tablet',
                isLaptop: deviceType === 'laptop',
                isDesktop: deviceType === 'desktop',
                isTouchDevice: 'ontouchstart' in window || navigator.maxTouchPoints > 0,
                width,
                height,
            });
        };

        window.addEventListener('resize', handleResize);
        window.addEventListener('orientationchange', handleResize);

        // Initial call
        handleResize();

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('orientationchange', handleResize);
        };
    }, []);

    return state;
}
