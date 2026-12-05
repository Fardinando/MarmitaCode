'use client';

import { motion, useReducedMotion } from 'motion/react';
import { C } from '@/components/ui';

export function Skeleton({
  className,
  style,
  radius = 10,
  height,
  width,
}: {
  className?: string;
  style?: React.CSSProperties;
  radius?: number;
  height?: number | string;
  width?: number | string;
}) {
  const reduce = useReducedMotion();
  const base: React.CSSProperties = {
    backgroundColor: C.surfaceContainer,
    borderRadius: radius,
    height,
    width,
    ...style,
  };
  if (reduce) return <div className={className} style={base} />;
  return (
    <motion.div
      className={className}
      style={base}
      animate={{ opacity: [0.55, 1, 0.55] }}
      transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
    />
  );
}

export function SkeletonText({ lines = 3, className }: { lines?: number; className?: string }) {
  return (
    <div className={`flex flex-col gap-2 ${className ?? ''}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          height={12}
          width={i === lines - 1 ? '70%' : '100%'}
          radius={6}
        />
      ))}
    </div>
  );
}

export function SkeletonCard({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={`rounded-[14px] p-5 flex flex-col gap-4 ${className ?? ''}`}
      style={{
        backgroundColor: C.surfaceContainerLowest,
        border: `1px solid ${C.outlineVariant}`,
        ...style,
      }}
    >
      <Skeleton height={18} width="60%" />
      <SkeletonText lines={3} />
    </div>
  );
}

export function SkeletonRow() {
  return (
    <div
      className="flex items-center gap-4 p-4"
      style={{ borderBottom: `1px solid ${C.outlineVariant}` }}
    >
      <Skeleton width={40} height={40} radius={999} />
      <div className="flex-1">
        <Skeleton height={13} width="40%" />
        <div className="h-2" />
        <Skeleton height={10} width="60%" />
      </div>
      <Skeleton height={24} width={80} radius={999} />
    </div>
  );
}

export function PanelSkeleton({
  title = true,
  cards = 4,
  rows = 0,
}: {
  title?: boolean;
  cards?: number;
  rows?: number;
}) {
  return (
    <div className="flex flex-col gap-6">
      {title && (
        <div className="flex flex-col gap-2">
          <Skeleton height={26} width={220} radius={8} />
          <Skeleton height={14} width={320} radius={6} />
        </div>
      )}
      {cards > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: cards }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}
      {rows > 0 && (
        <div
          className="rounded-[14px] overflow-hidden"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px solid ${C.outlineVariant}`,
          }}
        >
          {Array.from({ length: rows }).map((_, i) => (
            <SkeletonRow key={i} />
          ))}
        </div>
      )}
    </div>
  );
}
