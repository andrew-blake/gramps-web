import {describe, expect, it} from 'vitest'
import {
  mdiEmail,
  mdiFile,
  mdiFileCode,
  mdiFileDocument,
  mdiFileExcel,
  mdiFilePdfBox,
  mdiFilePowerpoint,
  mdiFileWord,
  mdiMap,
  mdiZipBox,
} from '@mdi/js'
import {mediaIconPath} from '../../src/util.js'

const OOXML = 'application/vnd.openxmlformats-officedocument'
const ODF = 'application/vnd.oasis.opendocument'

describe('mediaIconPath', () => {
  it.each([
    ['application/msword', mdiFileWord],
    [`${OOXML}.wordprocessingml.document`, mdiFileWord],
    ['application/vnd.ms-word.document.macroEnabled.12', mdiFileWord],
    [`${ODF}.text`, mdiFileWord],
    ['application/rtf', mdiFileWord],
    ['text/rtf', mdiFileWord],
    ['application/vnd.ms-excel', mdiFileExcel],
    [`${OOXML}.spreadsheetml.sheet`, mdiFileExcel],
    [`${ODF}.spreadsheet`, mdiFileExcel],
    ['text/csv', mdiFileExcel],
    ['text/x-comma-separated-values', mdiFileExcel],
    ['text/tab-separated-values', mdiFileExcel],
    ['application/vnd.ms-powerpoint', mdiFilePowerpoint],
    [`${OOXML}.presentationml.presentation`, mdiFilePowerpoint],
    [`${ODF}.presentation`, mdiFilePowerpoint],
    ['application/zip', mdiZipBox],
    ['application/x-zip-compressed', mdiZipBox],
    ['application/gzip', mdiZipBox],
    ['application/x-tar', mdiZipBox],
    ['application/x-7z-compressed', mdiZipBox],
    ['application/vnd.rar', mdiZipBox],
    ['text/html', mdiFileCode],
    ['application/xhtml+xml', mdiFileCode],
    ['text/xml', mdiFileCode],
    ['application/json', mdiFileCode],
    ['message/rfc822', mdiEmail],
    ['text/plain', mdiFileDocument],
    ['text/markdown', mdiFileDocument],
    ['application/pdf', mdiFilePdfBox],
  ])('has an icon for %s', (mime, path) => {
    expect(path).toBeTruthy()
    expect(mediaIconPath(mime)).toBe(path)
  })

  it.each([
    'application/geo+json',
    'application/gpx+xml',
    'application/vnd.google-earth.kml+xml',
    'application/vnd.google-earth.kmz',
  ])('keeps the map icon for %s', mime => {
    expect(mediaIconPath(mime)).toBe(mdiMap)
  })

  it.each(['application/octet-stream', 'application/epub+zip', 'unknown'])(
    'falls back to the file icon for %s',
    mime => {
      expect(mediaIconPath(mime)).toBe(mdiFile)
    }
  )
})
