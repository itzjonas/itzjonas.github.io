import { COSMIC_MODES, getFormation } from '@/lib/cosmic-formations';

describe('cosmic-formations', () => {
    it.each(COSMIC_MODES.map((m) => m.id))(
        'generates finite buffers for %s formation',
        (mode) => {
            const count = 600;
            const buf = getFormation(mode, count);

            expect(buf.positions).toHaveLength(count * 3);
            expect(buf.colors).toHaveLength(count * 3);
            expect(buf.sizes).toHaveLength(count);
            expect(buf.orbitSpeeds).toHaveLength(count);

            for (let i = 0; i < count * 3; i++) {
                expect(Number.isFinite(buf.positions[i])).toBe(true);
                expect(Number.isFinite(buf.colors[i])).toBe(true);
            }

            for (let i = 0; i < count; i++) {
                expect(buf.sizes[i]).toBeGreaterThan(0);
                expect(Number.isFinite(buf.orbitSpeeds[i])).toBe(true);
            }
        },
    );
});
