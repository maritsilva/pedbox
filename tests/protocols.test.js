import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PROTOCOLS,
  PROTOCOL_TAG_BADGES,
  getProtocolMeta,
  loadStructuredProtocol,
} from '../src/lib/protocolsRegistry.js';
import { universalSearch } from '../src/lib/universalSearch.js';

const VALID_COLORS = new Set([
  'blue', 'red', 'rose', 'amber', 'orange', 'green', 'teal', 'cyan', 'purple', 'indigo', 'slate',
]);
const VALID_CALLOUT_TONES = new Set([
  ...VALID_COLORS, 'yellow', 'emerald',
]);
const VALID_ICONS = new Set([
  'clipboard', 'activity', 'pill', 'alert', 'logout', 'info', 'stethoscope',
  'shield', 'gitbranch', 'droplets', 'heart', 'zap', 'book', 'thermometer',
  'users', 'wind', 'clock', 'check',
]);
const VALID_BLOCK_TYPES = new Set([
  'text', 'subheading', 'list', 'callout', 'cards', 'table', 'steps', 'kv',
]);

test('protocols registry contains all 42 unique protocols with valid metadata and specialty badges', () => {
  assert.equal(PROTOCOLS.length, 42, `expected 42 protocols, got ${PROTOCOLS.length}`);

  const ids = new Set();
  for (const p of PROTOCOLS) {
    assert.ok(p.id && typeof p.id === 'string', 'protocol id required');
    assert.ok(!ids.has(p.id), `duplicate protocol id: ${p.id}`);
    ids.add(p.id);

    assert.ok(p.title?.trim(), `title required for ${p.id}`);
    assert.ok(p.subtitle?.trim(), `subtitle required for ${p.id}`);
    assert.ok(p.especialidade?.trim(), `especialidade required for ${p.id}`);
    assert.ok(p.source?.trim(), `source required for ${p.id}`);
    assert.ok(Array.isArray(p.keywords) && p.keywords.length > 0, `keywords required for ${p.id}`);
    assert.ok(PROTOCOL_TAG_BADGES[p.especialidade], `missing badge style for specialty ${p.especialidade}`);
    assert.deepEqual(getProtocolMeta(p.id), p);
  }
});

test('all 30 structured PED protocols load cleanly and conform strictly to renderer schema', async () => {
  const structuredMetas = PROTOCOLS.filter((p) => p.dataGroup);
  assert.equal(structuredMetas.length, 30, `expected 30 structured protocols, got ${structuredMetas.length}`);

  const htmlTagRegex = /<(?:div|span|p|br|table|tr|td|th|ul|ol|li|strong|em|script|style|a)\b/i;

  for (const meta of structuredMetas) {
    const data = await loadStructuredProtocol(meta.id);
    assert.ok(data, `failed to load structured protocol: ${meta.id}`);
    assert.equal(data.id, meta.id, `id mismatch for ${meta.id}`);
    assert.ok(data.title?.trim(), `missing title in data for ${meta.id}`);
    assert.ok(data.source?.trim(), `missing source in data for ${meta.id}`);
    assert.ok(VALID_COLORS.has(data.color), `invalid hero color '${data.color}' in ${meta.id}`);
    assert.ok(data.intro && (typeof data.intro === 'string' || Array.isArray(data.intro)), `missing intro in ${meta.id}`);
    assert.ok(Array.isArray(data.sections) && data.sections.length >= 2, `expected >=2 sections in ${meta.id}`);
    assert.ok(Array.isArray(data.references) && data.references.length >= 1, `missing references in ${meta.id}`);

    for (const [sIdx, section] of data.sections.entries()) {
      assert.ok(section.title?.trim(), `missing section title in ${meta.id}[${sIdx}]`);
      if (section.color) {
        assert.ok(VALID_COLORS.has(section.color), `invalid section color '${section.color}' in ${meta.id}[${sIdx}]`);
      }
      if (section.icon) {
        assert.ok(VALID_ICONS.has(section.icon), `invalid section icon '${section.icon}' in ${meta.id}[${sIdx}]`);
      }
      assert.ok(Array.isArray(section.blocks) && section.blocks.length > 0, `empty blocks in ${meta.id}[${sIdx}]`);

      for (const [bIdx, block] of section.blocks.entries()) {
        assert.ok(VALID_BLOCK_TYPES.has(block.type), `invalid block type '${block.type}' in ${meta.id}[${sIdx}].blocks[${bIdx}]`);

        if (block.type === 'table') {
          assert.ok(Array.isArray(block.headers) && block.headers.length >= 2, `table headers invalid in ${meta.id}`);
          assert.ok(Array.isArray(block.rows) && block.rows.length >= 1, `table rows empty in ${meta.id}`);
          for (const [rIdx, row] of block.rows.entries()) {
            assert.equal(
              row.length,
              block.headers.length,
              `table column count mismatch in ${meta.id} section '${section.title}' row ${rIdx}: expected ${block.headers.length}, got ${row.length}`
            );
          }
        }

        if (block.type === 'callout' && block.tone) {
          assert.ok(VALID_CALLOUT_TONES.has(block.tone), `invalid callout tone '${block.tone}' in ${meta.id}`);
        }

        if (block.type === 'cards') {
          assert.ok(Array.isArray(block.items) && block.items.length > 0, `empty cards in ${meta.id}`);
          for (const card of block.items) {
            if (card.tone) {
              assert.ok(VALID_CALLOUT_TONES.has(card.tone), `invalid card tone '${card.tone}' in ${meta.id}`);
            }
          }
        }

        const serialized = JSON.stringify(block);
        assert.ok(!htmlTagRegex.test(serialized), `raw HTML tag detected in ${meta.id} section '${section.title}'`);
      }
    }
  }
});

test('universalSearch indexes newly added protocols with direct deep links', () => {
  const queries = [
    ['cetoacidose', 'cetoacidose-diabetica'],
    ['kawasaki', 'doenca-de-kawasaki'],
    ['doxiciclina', 'febre-maculosa'],
    ['sri', 'sequencia-rapida-intubacao'],
    ['colica nefretica', 'colica-nefretica'],
    ['capd', 'delirium-pediatria'],
    ['urticaria', 'urticaria-angioedema'],
    ['taquiarritmia', 'taquiarritmias'],
  ];

  for (const [query, expectedId] of queries) {
    const results = universalSearch(query, 50);
    const match = results.find(
      (r) => r.type === 'protocolo' && r.path === `/biblioteca?tab=protocolos&id=${expectedId}`
    );
    assert.ok(match, `expected universalSearch('${query}') to return protocol '${expectedId}'`);
  }
});
