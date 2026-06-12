import type React from 'react';
import { Card } from './card';
export function DialogMock({ title, children }: { title: string; children: React.ReactNode }) { return <Card className="border-dashed"><p className="mb-2 font-bold">{title}</p>{children}</Card>; }
