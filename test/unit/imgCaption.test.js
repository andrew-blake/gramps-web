import {afterEach, describe, expect, it} from 'vitest'
import '../../src/components/GrampsjsImg.js'

async function mount(props) {
  const el = document.createElement('grampsjs-img')
  Object.assign(el, {handle: 'h', caption: 'A letter', ...props})
  document.body.appendChild(el)
  await el.updateComplete
  return el.renderRoot.querySelector('.caption')
}

afterEach(() => {
  document.body.innerHTML = ''
})

describe('caption of media without a thumbnail', () => {
  it('shows the title and file type', async () => {
    const caption = await mount({mime: 'application/msword', fileType: 'doc'})
    expect(caption.textContent).toContain('A letter')
    expect(caption.textContent).toContain('doc')
  })

  it('is left out for media with a thumbnail', async () => {
    expect(await mount({mime: 'image/jpeg', fileType: 'JPG'})).toBeNull()
    expect(await mount({mime: 'application/pdf', fileType: 'PDF'})).toBeNull()
  })

  it('is shown when the thumbnail fails to load', async () => {
    const el = document.createElement('grampsjs-img')
    Object.assign(el, {handle: 'h', mime: 'video/mp4', caption: 'A film'})
    document.body.appendChild(el)
    await el.updateComplete
    expect(el.renderRoot.querySelector('.caption')).toBeNull()
    el.renderRoot.querySelector('img').dispatchEvent(new Event('error'))
    await el.updateComplete
    expect(el.renderRoot.querySelector('.caption').textContent).toContain(
      'A film'
    )
  })

  it('is left out if the caller gives none', async () => {
    expect(await mount({mime: 'application/msword', caption: ''})).toBeNull()
  })
})
