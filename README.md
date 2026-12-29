# St. Michael’s School, Okpanam

Independent website proposal by GLN Enterprise for St. Michael the Archangel Nursery and Primary School. Built with Next.js and TypeScript.

## Local development

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run typecheck
```

The public site includes school identity, Catholic mission, commission leadership, four learning stages, admissions and contact details. The admissions form prepares text locally for a family to use when contacting the office.

## Portal walkthrough

Open `/portal` and select **Fill sample credentials**. Sign in and choose one of the sample invoices under **Fees & receipts**. Run either card or bank-transfer simulation, then download the sample receipt PDF. Results persist only in the visitor’s browser. Use **Reset sample history** to rerun the walkthrough. All learner names, amounts, notices and references in the portal are demonstration data.

The demo sign-in is public and client-side. For an official rollout, connect a school-approved identity provider and a server-side student ledger, verify school-controlled payment webhooks, and configure receipts, access permissions and audit trails. The existing school portal is linked separately for real accounts.

## School information

- [School profile](https://stmichaelschoolsokpanam.com/about-us/) supplies diocesan ownership, educational approach, motto and the published Education Commission.
- [Our Schools](https://stmichaelschoolsokpanam.com/our-schools/) supplies the four available stages and planned secondary status.
- [Contact](https://stmichaelschoolsokpanam.com/contact/) supplies the location and two phone numbers. The original page’s placeholder email was omitted.
- [Existing parent portal](https://portal.stmichaelschoolsokpanam.com/signin/index) is available for official school access.
- [Official photo gallery](https://stmichaelschoolsokpanam.com/gallery/) is the source of the six photos shown on the site. The independent proposal uses WebP copies and links back to the school’s originals. The campus photo is used in the social preview.
- [GCatholic parish directory](https://gcatholic.org/churches/africa/152112) corroborates the parish locality and Diocese of Issele-Uku. Its location is for the church.
