import { test } from 'node:test';
import assert from 'node:assert/strict';
import { classifyViewport } from '../src/hooks/useViewportSize.ts';
import { panelLayout } from '../src/components/Scene/panelLayout.ts';
const cases = [[1920,1080,6],[1366,768,6],[1280,720,6],[1024,768,6],[900,700,4],[768,1024,2],[600,900,2],[430,932,0],[390,844,0],[360,800,0],[320,700,0]];
test('all target viewport classes have deliberate scene compositions', () => {
  for (const [width,height,count] of cases) assert.equal(panelLayout(classifyViewport(width,height)).length,count,`${width}x${height}`);
});
test('every layout retains unique panel IDs', () => {
  for (const [width,height] of cases) {
    const ids = panelLayout(classifyViewport(width,height)).map(panel => panel.id);
    assert.equal(new Set(ids).size,ids.length,`${width}x${height}`);
  }
});
