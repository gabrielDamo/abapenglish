/* projects.js */

/* ============================
   CODE FILES DATABASE
============================ */
const FILES = {
  hello_world: {
    name: 'z_hello_world.abap',
    code: `REPORT z_hello_world.

*--------------------------------------------------------------*
* Hello World — OOP ABAP
* Author : Gabriel Damo
* Date   : 2025
* Desc   : First structured program using OOP concepts
*--------------------------------------------------------------*

CLASS lcl_developer DEFINITION.
  PUBLIC SECTION.
    DATA: name    TYPE string VALUE 'Gabriel Damo',
          role    TYPE string VALUE 'BP Trainee',
          passion TYPE string VALUE 'ABAP Development'.
    METHODS: introduce,
             get_info RETURNING VALUE(rv_info) TYPE string.
ENDCLASS.

CLASS lcl_developer IMPLEMENTATION.
  METHOD introduce.
    WRITE: / 'Hello, World!'.
    WRITE: / 'Name   :', name.
    WRITE: / 'Role   :', role.
    WRITE: / 'Passion:', passion.
  ENDMETHOD.

  METHOD get_info.
    rv_info = |{ name } — { role }|.
  ENDMETHOD.
ENDCLASS.

START-OF-SELECTION.
  DATA(lo_dev) = NEW lcl_developer( ).
  lo_dev->introduce( ).
  WRITE: / lo_dev->get_info( ).`
  },

  alv_customer_report: {
    name: 'z_alv_customer_report.abap',
    code: `REPORT z_alv_customer_report.

*--------------------------------------------------------------*
* ALV Grid — Customer Report (Work In Progress)
* Author : Gabriel Damo
* Date   : 2026
* Desc   : Interactive ALV report for customer data
*--------------------------------------------------------------*

TABLES: kna1.

TYPES: BEGIN OF ty_customer,
         kunnr TYPE kna1-kunnr,
         name1 TYPE kna1-name1,
         land1 TYPE kna1-land1,
         ort01 TYPE kna1-ort01,
       END OF ty_customer.

DATA: gt_customers TYPE TABLE OF ty_customer,
      gs_customer  TYPE ty_customer.

* ALV references
DATA: go_grid      TYPE REF TO cl_gui_alv_grid,
      go_container TYPE REF TO cl_gui_custom_container.

* Selection screen
SELECT-OPTIONS: so_kunnr FOR kna1-kunnr.

START-OF-SELECTION.
  PERFORM fetch_data.
  PERFORM display_alv.

*&---------------------------------------------------------------------*
FORM fetch_data.
  SELECT kunnr name1 land1 ort01
    FROM kna1
    INTO TABLE gt_customers
    WHERE kunnr IN so_kunnr.

  IF sy-subrc <> 0.
    MESSAGE 'No customers found.' TYPE 'I'.
  ENDIF.
ENDFORM.

*&---------------------------------------------------------------------*
FORM display_alv.
  " TODO: Implement ALV Grid with custom toolbar
  " Work in progress — adding column layout and events
  WRITE: / 'ALV Display — coming soon.'.
ENDFORM.`
  },

  data_validation: {
    name: 'z_fm_data_validation.abap',
    code: `FUNCTION z_fm_data_validation.
*--------------------------------------------------------------*
* Function Module — Data Validation (Work In Progress)
* Author : Gabriel Damo
* Date   : 2026
* Desc   : Reusable module to validate input data
*--------------------------------------------------------------*
*  IMPORTING
*     VALUE(iv_input)  TYPE  string
*  EXPORTING
*     VALUE(ev_valid)  TYPE  abap_bool
*     VALUE(ev_msg)    TYPE  string
*  EXCEPTIONS
*     invalid_input
*--------------------------------------------------------------*

  " Initialize output
  ev_valid = abap_false.
  ev_msg   = space.

  " Check for empty input
  IF iv_input IS INITIAL.
    ev_msg = 'Input cannot be empty.'.
    RAISE invalid_input.
  ENDIF.

  " Check minimum length
  IF strlen( iv_input ) < 3.
    ev_msg = 'Input must have at least 3 characters.'.
    RAISE invalid_input.
  ENDIF.

  " If all validations pass
  ev_valid = abap_true.
  ev_msg   = 'Input is valid.'.

ENDFUNCTION.`
  },

  lcl_developer: {
    name: 'lcl_developer.abap',
    code: `*--------------------------------------------------------------*
* Class: lcl_developer
* Author: Gabriel Damo
* Desc  : Local class representing a developer profile
*--------------------------------------------------------------*

CLASS lcl_developer DEFINITION.
  PUBLIC SECTION.
    DATA: mv_name    TYPE string,
          mv_role    TYPE string,
          mv_lang    TYPE string,
          mv_level   TYPE i.

    METHODS:
      constructor
        IMPORTING
          iv_name  TYPE string
          iv_role  TYPE string
          iv_lang  TYPE string
          iv_level TYPE i,
      display_profile,
      is_senior RETURNING VALUE(rv_result) TYPE abap_bool.

  PRIVATE SECTION.
    CONSTANTS: c_senior_level TYPE i VALUE 5.
ENDCLASS.

CLASS lcl_developer IMPLEMENTATION.
  METHOD constructor.
    mv_name  = iv_name.
    mv_role  = iv_role.
    mv_lang  = iv_lang.
    mv_level = iv_level.
  ENDMETHOD.

  METHOD display_profile.
    WRITE: / '--- Developer Profile ---'.
    WRITE: / 'Name :', mv_name.
    WRITE: / 'Role :', mv_role.
    WRITE: / 'Lang :', mv_lang.
    WRITE: / 'Level:', mv_level.
    IF is_senior( ) = abap_true.
      WRITE: / 'Status: Senior'.
    ELSE.
      WRITE: / 'Status: Junior / Mid'.
    ENDIF.
  ENDMETHOD.

  METHOD is_senior.
    rv_result = COND #( WHEN mv_level >= c_senior_level
                        THEN abap_true
                        ELSE abap_false ).
  ENDMETHOD.
ENDCLASS.`
  },

  internal_tables: {
    name: 'z_study_internal_tables.abap',
    code: `REPORT z_study_internal_tables.

*--------------------------------------------------------------*
* Study: Internal Tables in ABAP
* Author: Gabriel Damo — Study Notes
* Desc  : Examples of Standard, Sorted and Hashed tables
*--------------------------------------------------------------*

" === 1. STANDARD TABLE ===
" Access: INDEX or full scan
" Use when: order doesn't matter, duplicates allowed
TYPES: BEGIN OF ty_person,
         id   TYPE i,
         name TYPE string,
       END OF ty_person.

DATA: gt_standard TYPE TABLE       OF ty_person,
      gt_sorted   TYPE SORTED TABLE OF ty_person WITH UNIQUE KEY id,
      gt_hashed   TYPE HASHED TABLE OF ty_person WITH UNIQUE KEY id.

" --- Filling tables ---
DATA(ls_person) = VALUE ty_person( id = 1 name = 'Gabriel' ).
APPEND ls_person TO gt_standard.
INSERT ls_person INTO TABLE gt_sorted.
INSERT ls_person INTO TABLE gt_hashed.

" === 2. READING ===
" Standard — by index (fast) or WHERE (slow)
READ TABLE gt_standard INDEX 1 INTO DATA(ls_std).

" Sorted — binary search (fast)
READ TABLE gt_sorted WITH KEY id = 1 INTO DATA(ls_srt).

" Hashed — hash key (fastest for single read)
READ TABLE gt_hashed WITH TABLE KEY id = 1 INTO DATA(ls_hsh).

START-OF-SELECTION.
  WRITE: / 'Standard:', ls_std-name.
  WRITE: / 'Sorted  :', ls_srt-name.
  WRITE: / 'Hashed  :', ls_hsh-name.`
  },

  select_statements: {
    name: 'z_study_select_open_sql.abap',
    code: `REPORT z_study_select_open_sql.

*--------------------------------------------------------------*
* Study: Open SQL SELECT Statements
* Author: Gabriel Damo — Study Notes
* Desc  : Different ways to SELECT data in ABAP
*--------------------------------------------------------------*

" === 1. SELECT SINGLE ===
DATA ls_mara TYPE mara.

SELECT SINGLE matnr mtart matkl
  FROM mara
  INTO CORRESPONDING FIELDS OF ls_mara
  WHERE matnr = '000000000000100001'.

WRITE: / 'Material:', ls_mara-matnr.

" === 2. SELECT INTO TABLE ===
DATA gt_mara TYPE TABLE OF mara.

SELECT matnr mtart matkl
  FROM mara
  INTO TABLE gt_mara
  UP TO 10 ROWS.

" === 3. SELECT with JOIN ===
TYPES: BEGIN OF ty_mat_desc,
         matnr TYPE mara-matnr,
         maktx TYPE makt-maktx,
       END OF ty_mat_desc.

DATA gt_mat_desc TYPE TABLE OF ty_mat_desc.

SELECT a~matnr b~maktx
  FROM mara AS a
  INNER JOIN makt AS b ON a~matnr = b~matnr
  INTO TABLE gt_mat_desc
  WHERE b~spras = sy-langu
  UP TO 5 ROWS.

START-OF-SELECTION.
  LOOP AT gt_mat_desc INTO DATA(ls_mat).
    WRITE: / ls_mat-matnr, ls_mat-maktx.
  ENDLOOP.`
  }
};

/* ============================
   FILE TREE LOGIC
============================ */
// Folder toggle
document.querySelectorAll('.folder-row').forEach(row => {
  row.addEventListener('click', () => {
    const folder   = row.parentElement;
    const children = folder.querySelector('.folder-children');
    const arrow    = row.querySelector('.folder-arrow');
    const isOpen   = folder.classList.toggle('open');

    if (isOpen) {
      children.style.display = 'block';
      arrow.textContent = '▾';
    } else {
      children.style.display = 'none';
      arrow.textContent = '▸';
    }
  });
});

// File click → show preview
const previewEmpty   = document.getElementById('previewEmpty');
const previewContent = document.getElementById('previewContent');
const previewCode    = document.getElementById('previewCode');
const previewFname   = document.getElementById('previewFilename');
const downloadBtn    = document.getElementById('downloadBtn');

let activeFile = null;

function highlight(code) {
  // Simple ABAP syntax highlight
  return code
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    // Comments
    .replace(/(^\*.*$)/gm, '<span class="cm">$1</span>')
    .replace(/(".*$)/gm, '<span class="cm">$1</span>')
    // Keywords
    .replace(/\b(REPORT|CLASS|ENDCLASS|DEFINITION|IMPLEMENTATION|PUBLIC|PRIVATE|SECTION|DATA|TYPES|TYPE|BEGIN|END|OF|TABLE|SORTED|HASHED|WITH|UNIQUE|KEY|METHODS|METHOD|ENDMETHOD|FORM|ENDFORM|FUNCTION|ENDFUNCTION|SELECT|FROM|INTO|WHERE|INNER|JOIN|ON|UP|TO|ROWS|LOOP|AT|ENDLOOP|READ|INDEX|INSERT|APPEND|WRITE|IF|ENDIF|COND|WHEN|THEN|ELSE|VALUE|NEW|IMPORTING|EXPORTING|RETURNING|EXCEPTIONS|RAISE|PERFORM|TABLES|SELECT-OPTIONS|START-OF-SELECTION|CONSTANTS|AS|IN|CORRESPONDING|FIELDS|SINGLE)\b/g,
      '<span class="kw">$1</span>')
    // Strings
    .replace(/'([^']*)'/g, "<span class=\"str\">'$1'</span>")
    // Names starting with z_ or lcl_
    .replace(/\b(z_[a-z_0-9]+|lcl_[a-z_0-9]+|go_[a-z_0-9]+|gt_[a-z_0-9]+|gs_[a-z_0-9]+|ls_[a-z_0-9]+|lv_[a-z_0-9]+|mv_[a-z_0-9]+|iv_[a-z_0-9]+|ev_[a-z_0-9]+|rv_[a-z_0-9]+|cv_[a-z_0-9]+|ty_[a-z_0-9]+)\b/g,
      '<span class="nm">$1</span>');
}

function addLineNumbers(code) {
  return code.split('\n').map((line, i) =>
    `<span class="ln">${String(i + 1).padStart(2, ' ')}</span>${line}`
  ).join('\n');
}

function showFile(fileKey) {
  const file = FILES[fileKey];
  if (!file) return;

  activeFile = fileKey;

  // Update active state in tree
  document.querySelectorAll('.tree-file').forEach(f => f.classList.remove('active'));
  document.querySelector(`[data-file="${fileKey}"]`)?.classList.add('active');

  // Render
  previewFname.textContent = file.name;
  previewCode.innerHTML = addLineNumbers(highlight(file.code));

  previewEmpty.style.display   = 'none';
  previewContent.style.display = 'flex';
}

document.querySelectorAll('.tree-file').forEach(fileEl => {
  fileEl.addEventListener('click', () => showFile(fileEl.dataset.file));
});

// Download
downloadBtn?.addEventListener('click', () => {
  if (!activeFile) return;
  const file    = FILES[activeFile];
  const blob    = new Blob([file.code], { type: 'text/plain' });
  const url     = URL.createObjectURL(blob);
  const a       = document.createElement('a');
  a.href        = url;
  a.download    = file.name;
  a.click();
  URL.revokeObjectURL(url);
});

/* ============================
   FILTER TABS
============================ */
const filterBtns = document.querySelectorAll('.filter-btn');
const cards      = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    cards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      if (match) {
        card.classList.remove('hidden');
        requestAnimationFrame(() => card.classList.add('visible'));
      } else {
        card.classList.add('hidden');
        card.classList.remove('visible');
      }
    });
  });
});

/* ============================
   SCROLL REVEAL
============================ */
const revObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.classList.contains('project-card')
        ? [...cards].indexOf(entry.target) * 80 : 0;
      setTimeout(() => entry.target.classList.add('visible'), delay);
      revObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

cards.forEach(c => revObs.observe(c));
document.querySelectorAll('.tl-item').forEach(el => revObs.observe(el));

const skillObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const row  = entry.target;
      const fill = row.querySelector('.skill-fill');
      setTimeout(() => {
        row.classList.add('visible');
        if (fill) fill.style.width = fill.dataset.width + '%';
      }, i * 110);
      skillObs.unobserve(row);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.skill-row').forEach(el => skillObs.observe(el));