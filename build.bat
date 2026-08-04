@echo off
REM Build script for "Ash and Marrow"
if not exist output mkdir output

pandoc metadata.yaml chapter_01.md chapter_02.md chapter_03.md chapter_04.md chapter_05.md chapter_06.md chapter_07.md chapter_08.md chapter_09.md chapter_10.md chapter_11.md chapter_12.md chapter_13.md chapter_14.md chapter_15.md chapter_16.md chapter_17.md chapter_18.md chapter_19.md chapter_20.md chapter_21.md chapter_22.md chapter_23.md chapter_24.md chapter_25.md ^
  -o output\ash_and_marrow.html --standalone --toc --toc-depth=2 --css=style.css --epub-cover-image=cover.jpg

pandoc metadata.yaml chapter_01.md chapter_02.md chapter_03.md chapter_04.md chapter_05.md chapter_06.md chapter_07.md chapter_08.md chapter_09.md chapter_10.md chapter_11.md chapter_12.md chapter_13.md chapter_14.md chapter_15.md chapter_16.md chapter_17.md chapter_18.md chapter_19.md chapter_20.md chapter_21.md chapter_22.md chapter_23.md chapter_24.md chapter_25.md ^
  -o output\ash_and_marrow.epub --toc --toc-depth=2 --epub-cover-image=cover.jpg

pandoc metadata.yaml chapter_01.md chapter_02.md chapter_03.md chapter_04.md chapter_05.md chapter_06.md chapter_07.md chapter_08.md chapter_09.md chapter_10.md chapter_11.md chapter_12.md chapter_13.md chapter_14.md chapter_15.md chapter_16.md chapter_17.md chapter_18.md chapter_19.md chapter_20.md chapter_21.md chapter_22.md chapter_23.md chapter_24.md chapter_25.md ^
  -o output\ash_and_marrow.pdf --toc --toc-depth=2 --pdf-engine=xelatex --variable geometry="margin=1in"

echo Build complete! Files in output\
pause
