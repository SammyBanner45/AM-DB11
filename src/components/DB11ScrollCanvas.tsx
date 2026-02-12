'use client';

import { useEffect, useRef, useState } from 'react';
import { MotionValue, useMotionValueEvent } from 'framer-motion';

interface DB11ScrollCanvasProps {
    scrollYProgress: MotionValue<number>;
    totalFrames: number;
    imageFolderPath: string;
}

export default function DB11ScrollCanvas({
    scrollYProgress,
    totalFrames,
    imageFolderPath,
}: DB11ScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Preload Images
    useEffect(() => {
        let loadedCount = 0;
        const loadedImages: HTMLImageElement[] = [];
        let isCancelled = false;

        const loadImages = async () => {
            const promises = [];

            for (let i = 1; i <= totalFrames; i++) {
                const img = new Image();
                // Dynamically handle naming: "ezgif-frame-001.jpg"
                const formattedIndex = i.toString().padStart(3, '0');
                img.src = `${imageFolderPath}/ezgif-frame-${formattedIndex}.jpg`;

                const promise = new Promise((resolve) => {
                    img.onload = () => {
                        if (!isCancelled) {
                            loadedCount++;
                            resolve(img);
                        }
                    };
                    img.onerror = () => {
                        console.error(`Failed to load frame ${i}`);
                        resolve(null);
                    };
                });
                promises.push(promise);
            }

            const results = await Promise.all(promises);
            
            if (!isCancelled) {
                // Filter out any failed loads (nulls) and cast to HTMLImageElement
                const successImages = results.filter((img): img is HTMLImageElement => img !== null);
                setImages(successImages);
                setIsLoaded(true);
            }
        };

        loadImages();

        return () => {
            isCancelled = true;
        };
    }, [totalFrames, imageFolderPath]);

    // Render Logic
    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !images[index]) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Handle high DPI
        const dpr = window.devicePixelRatio || 1;
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;

        // Reset transform to handle high DPI scaling
        ctx.scale(dpr, dpr);

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const img = images[index];

        // Calculate aspect ratio for object-fit: contain logic
        const imgRatio = img.width / img.height;
        const canvasRatio = window.innerWidth / window.innerHeight;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (canvasRatio > imgRatio) {
            // Canvas is wider than image (fit height)
            drawHeight = window.innerHeight;
            drawWidth = drawHeight * imgRatio;
            offsetX = (window.innerWidth - drawWidth) / 2;
            offsetY = 0;
        } else {
            // Canvas is taller than image (fit width)
            drawWidth = window.innerWidth;
            drawHeight = drawWidth / imgRatio;
            offsetX = 0;
            offsetY = (window.innerHeight - drawHeight) / 2;
        }

        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // Sync with scroll
    useMotionValueEvent(scrollYProgress, 'change', (latest) => {
        if (!isLoaded || images.length === 0) return;

        // Map 0-1 to frame index
        const frameIndex = Math.min(
            totalFrames - 1,
            Math.floor(latest * totalFrames)
        );

        requestAnimationFrame(() => renderFrame(frameIndex));
    });

    // Initial render once loaded
    useEffect(() => {
        if (isLoaded && images.length > 0) {
            renderFrame(0);
        }
    }, [isLoaded, images]);

    // Handle resize
    useEffect(() => {
        const handleResize = () => {
            if (isLoaded && images.length > 0) {
                const currentProgress = scrollYProgress.get();
                const frameIndex = Math.min(
                    totalFrames - 1,
                    Math.floor(currentProgress * totalFrames)
                );
                renderFrame(frameIndex);
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [isLoaded, images, scrollYProgress, totalFrames]);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full object-contain"
            style={{ width: '100%', height: '100%' }}
        />
    );
}
