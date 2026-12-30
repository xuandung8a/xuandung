import { test } from 'node:test';
import assert from 'node:assert/strict';
import { exposureFor, previewWidth } from '../../src/features/upload/quality.ts';

test('xem trước vẽ đúng số điểm màn hình sẽ hiện, kể cả màn hình tỉ lệ 150%', () => {
  assert.equal(previewWidth(340, 1.5, 564), 510);
  assert.equal(previewWidth(340, 1, 564), 340);
});

test('xem trước không vượt số điểm thật có trong vùng cắt, để không giả vờ rõ hơn', () => {
  assert.equal(previewWidth(340, 2, 564), 564);
  assert.equal(previewWidth(340, 3, 400), 400);
  assert.equal(previewWidth(340, 1.5, 150), 200);
});

test('chưa biết bề rộng hiển thị thì dùng 400, và tỉ lệ màn hình dưới 1 coi như 1', () => {
  assert.equal(previewWidth(0, 1.5, 800), 400);
  assert.equal(previewWidth(340, 0.5, 800), 340);
});

test('độ sáng: giữ cách cũ khi chưa biết mặt', () => {
  assert.equal(exposureFor(128, 50, null), null);
  assert.deepEqual(exposureFor(60, 50, null), { brightness: 1.13, contrast: 1 });
  assert.deepEqual(exposureFor(200, 50, null), { brightness: 0.88, contrast: 1 });
  assert.deepEqual(exposureFor(128, 40, null), { brightness: 1, contrast: 1.08 });
});

test('độ sáng: mặt tối trong ảnh có nền sáng thì được nâng, theo mặt chứ không theo trung bình cả ảnh', () => {
  // trung bình cả ảnh 128 nên cách cũ không làm gì
  assert.deepEqual(exposureFor(128, 50, 95), { brightness: 1.24, contrast: 1 });
});

test('độ sáng: nâng tối đa 40%, mặt quá sáng thì hạ tối đa 20%', () => {
  assert.equal(exposureFor(128, 50, 60)?.brightness, 1.4);
  assert.equal(exposureFor(128, 50, 125), null);
  assert.equal(exposureFor(128, 50, 200)?.brightness, 0.8);
  assert.equal(exposureFor(128, 50, 170), null);
});

test('độ sáng: số đo mặt vô lý (gần đen) thì bỏ qua, không nâng bừa', () => {
  assert.equal(exposureFor(128, 50, 12), null);
});
