import {afterEach, expect, it, vi} from 'vitest'
import {GrampsjsViewMediaLightbox} from '../../src/views/GrampsjsViewMediaLightbox.js'
import {getInitialAppState} from '../../src/appState.js'

async function mount(data) {
  const el = document.createElement('grampsjs-view-media-lightbox')
  el.appState = getInitialAppState()
  el.active = true
  el._data = {handle: 'h', gramps_id: 'O1', ...data}
  document.body.appendChild(el)
  await el.updateComplete
  return el.renderRoot.querySelector('.no-preview')
}

afterEach(() => {
  vi.restoreAllMocks()
  document.body.innerHTML = ''
})

it('offers a file without a preview for download', async () => {
  const download = vi
    .spyOn(GrampsjsViewMediaLightbox.prototype, '_handleDownload')
    .mockImplementation(() => {})
  const panel = await mount({mime: 'application/msword', path: 'a/letter.doc'})
  expect(panel.querySelector('.type').textContent).toBe('doc')
  panel.querySelector('md-filled-button').click()
  expect(download).toHaveBeenCalledOnce()
})

it('shows no file type for a file without an extension', async () => {
  const panel = await mount({mime: 'application/msword', path: 'letter'})
  expect(panel.querySelector('.type')).toBeNull()
})

it('leaves images, PDFs and recordings as they are', async () => {
  expect(await mount({mime: 'image/jpeg', path: 'a.jpg'})).toBeNull()
  expect(await mount({mime: 'application/pdf', path: 'a.pdf'})).toBeNull()
  expect(await mount({mime: 'audio/mpeg', path: 'a.mp3'})).toBeNull()
})
