import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { ShieldAlert, Trophy } from 'lucide-react';

export interface BadgeData {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export function GamificationCard({ badges }: { badges: BadgeData[] }) {
  return (
    <Card className="bg-white/5 border-white/10 glass w-full h-full">
      <CardHeader className="border-b border-white/10 pb-4">
        <CardTitle className="text-xl font-bold flex items-center gap-2">
          <Trophy className="text-yellow-500" size={24} />
          Your Achievements
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        {badges.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-8 text-white/40">
            <ShieldAlert size={48} className="mb-4 opacity-50" />
            <p>You have not earned any badges yet.</p>
            <p className="text-sm mt-1">Keep learning to unlock achievements!</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {badges.map((badge) => (
              <div 
                key={badge.id}
                className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col items-center text-center hover:bg-white/10 transition group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="text-4xl mb-3">{badge.icon}</div>
                <h4 className="font-bold text-sm text-white mb-1 relative z-10">{badge.name}</h4>
                <p className="text-xs text-white/50 relative z-10 line-clamp-2">{badge.description}</p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
