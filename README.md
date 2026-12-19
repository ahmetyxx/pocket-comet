# Pocket Comet

[Open the sample book](https://ahmetyxx.github.io/pocket-comet/)

Select Mia the fox or Leo the bunny. Both characters have a matching cover spread and an eight-page interior. Four story scenes alternate with blank backs so that each drawing can be colored separately.

This is a static, independent portfolio example. The page switches between prebuilt editions. There is no account, photo upload, personal data entry, order submission or live connection to a shop or printer.

## What was tested

The illustrations were drawn with vector paths in Python and rendered as individual files with ReportLab. A local test used numbered slots to assemble the cover and story pages separately with pypdf.

- Both shuffled inputs yielded the same PDFs as their correctly ordered counterparts.
- Missing pages, duplicate slots, a different edition, a page of the wrong size and a changed file were each rejected in both editions. File comparisons used known sample data. A real store would need its own trusted record of each order and its assets.
- The eight US Letter pages measure 612 × 792 points each. Pages 2, 4, 6 and 8 are blank. Type is embedded, with a safety margin around each illustration and caption.
- The one-page color wrap measures 1242 × 810 points, with nine points of outer bleed. This example assumes saddle stitching without a spine. The final printer template, paper and product selection need checking with the actual supplier. No sandbox or production order was submitted.
- Chrome and WebKit were checked at 12 widths from 320 to 1920 pixels. Both browsers downloaded copies that matched all four original PDFs.

## Pricing model

The slider models 1–100 orders with one unique personalized item in each, on one monthly plan. It uses the [Customily pricing schedule](https://www.customily.com/pricing) and [Lulu USD fulfillment fee](https://help.api.lulu.com/en/support/solutions/articles/64000265990-per-order-fulfillment-fee) as of December 2026. Actual printing, delivery, tax, payment processing, hosting, ecommerce plan and setup are separate. Check a real quote for your product and destination. Avoid adding a fulfillment fee again if it is already included in a print quote.

Further reading includes [multi-file templates](https://help.customily.com/articles/5419388498-multi-file-templates), [Lulu's book guide](https://assets.lulu.com/media/guides/en/lulu-book-creation-guide.pdf) and [binding dimensions](https://help.api.lulu.com/en/support/solutions/articles/64000254616-how-is-spine-width-calculated-).

## Credits

Original sample code, artwork and story created with AI assistance. The two sample names are fictional. Lilita One and Varela Round are distributed with their [Lilita One](lilitaone-OFL.txt) and [Varela Round](varelaround-OFL.txt) font licenses. No affiliation with the companies mentioned.
