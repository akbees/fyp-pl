/**
 * CK Editor templates and components from this link:
 * https://ckeditor.com/ckeditor-5/builder/#installation/NoNgNARATAdA7DADBSBGRVUFYCcPFaIAcqIALCKgMyVlVm6aKo5HlRHNxGcoQCmAOxSIwwVGFFTJYVAF1IVOADNlcfgEMIcoA===
 */

import {useState, useEffect, useRef, useMemo} from 'react';
import {CKEditor} from '@ckeditor/ckeditor5-react';
import {
  ClassicEditor,
  Alignment,
  AutoImage,
  AutoLink,
  Autosave,
  Base64UploadAdapter,
  BlockQuote,
  Bold,
  Essentials,
  FontBackgroundColor,
  FontColor,
  FontFamily,
  FontSize,
  GeneralHtmlSupport,
  ImageBlock,
  ImageEditing,
  ImageInsert,
  ImageInsertViaUrl,
  ImageResize,
  ImageStyle,
  ImageToolbar,
  ImageUpload,
  ImageUtils,
  Italic,
  Link,
  List,
  ListProperties,
  Paragraph,
  PasteFromOffice,
  Table,
  TableColumnResize,
  TableProperties,
  TableToolbar,
  Underline,
  WordCount,
  EditorConfig,
} from 'ckeditor5';

import 'ckeditor5/ckeditor5.css';
import './DarkEditorTheme.css';

/**
 * Create a free account with a trial: https://portal.ckeditor.com/checkout?plan=free
 */
const LICENSE_KEY = 'GPL'; //  GPL or <YOUR_LICENSE_KEY>.

export const CKEditorConfig: EditorConfig = {
  toolbar: {
    items: [
      'undo',
      'redo',
      '|',
      'bold',
      'italic',
      'underline',
      'alignment',
      '|',
      'fontSize',
      'fontFamily',
      'fontColor',
      'fontBackgroundColor',
      '-',
      'link',
      'insertImage',
      'insertTable',
      'blockQuote',
      '|',
      'bulletedList',
      'numberedList',
    ],
    shouldNotGroupWhenFull: true,
  },
  plugins: [
    Alignment,
    AutoImage,
    AutoLink,
    Autosave,
    Base64UploadAdapter,
    BlockQuote,
    Bold,
    Essentials,
    FontBackgroundColor,
    FontColor,
    FontFamily,
    FontSize,
    GeneralHtmlSupport,
    ImageBlock,
    ImageEditing,
    ImageInsert,
    ImageInsertViaUrl,
    ImageResize,
    ImageStyle,
    ImageToolbar,
    ImageUpload,
    ImageUtils,
    Italic,
    Link,
    List,
    ListProperties,
    Paragraph,
    PasteFromOffice,
    Table,
    TableColumnResize,
    TableProperties,
    TableToolbar,
    Underline,
    WordCount,
  ],
  fontFamily: {
    supportAllValues: true,
  },
  fontSize: {
    options: ['12pt', '14pt', '16pt', '18pt', '24pt', '32pt'],
    supportAllValues: true,
  },
  htmlSupport: {
    allow: [
      {
        name: /^.*$/,
        styles: true,
        attributes: true,
        classes: true,
      },
    ],
  },
  image: {
    toolbar: [
      'imageStyle:alignBlockLeft',
      'imageStyle:block',
      'imageStyle:alignBlockRight',
      '|',
      'resizeImage',
    ],
    styles: {
      options: ['alignBlockLeft', 'block', 'alignBlockRight'],
    },
  },
  licenseKey: LICENSE_KEY,
  link: {
    addTargetToExternalLinks: true,
    defaultProtocol: 'https://',
    decorators: {
      toggleDownloadable: {
        mode: 'manual',
        label: 'Downloadable',
        attributes: {
          download: 'file',
        },
      },
    },
  },
  list: {
    properties: {
      styles: true,
      startIndex: true,
      reversed: true,
    },
  },
  placeholder: 'Type or paste your content here!',
  table: {
    contentToolbar: ['tableColumn', 'tableRow', 'mergeTableCells', 'tableProperties'],
  },
};

const Editor = () => {
  const editorContainerRef = useRef(null);
  const editorRef = useRef(null);
  const editorWordCountRef = useRef<HTMLDivElement | null>(null);
  const [isLayoutReady, setIsLayoutReady] = useState(false);

  useEffect(() => {
    setIsLayoutReady(true);

    return () => setIsLayoutReady(false);
  }, []);

  const editorConfig: EditorConfig | undefined = useMemo(() => {
    if (!isLayoutReady) {
      return CKEditorConfig;
    }

    return;
  }, [isLayoutReady]);

  return (
    <div className="wrapper">
      <div className="main-container">
        <div
          className="editor-container editor-container_classic-editor"
          ref={editorContainerRef}>
          <div className="editor-container__editor">
            <div ref={editorRef}>
              {editorConfig && (
                <CKEditor
                  onReady={editor => {
                    const wordCount = editor.plugins.get('WordCount');
                    editorWordCountRef.current?.appendChild(wordCount.wordCountContainer);
                  }}
                  editor={ClassicEditor}
                  config={editorConfig}
                />
              )}
            </div>
          </div>
          <div className="editor_container__word-count" ref={editorWordCountRef}></div>
        </div>
      </div>
    </div>
  );
};

export default Editor;
