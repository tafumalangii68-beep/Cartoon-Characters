import Link from "next/link";
import FinderCta from "@/components/FinderCta";
import JsonLd from "@/components/JsonLd";
import PageHeader from "@/components/PageHeader";
import { articleSchema, buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import type { StaticImageData } from "next/image";
import Illustration from "@/components/Illustration";
import imgPersonality from "@/public/images/guide-personality.webp";
import imgShapes from "@/public/images/guide-shapes.webp";
import imgSilhouette from "@/public/images/guide-silhouette.webp";
import imgProportions from "@/public/images/guide-proportions.webp";
import imgColor from "@/public/images/guide-color.webp";
import imgExpressions from "@/public/images/guide-expressions.webp";
import imgModelSheet from "@/public/images/guide-model-sheet.webp";

const path = "/guides/how-to-create-a-cartoon-character";
const title = "How to Create a Cartoon Character: Step-by-Step Guide";
const description =
  "Learn how to create an original cartoon character step by step: personality, shape language, silhouette, exaggeration, color, expressions, and model sheets.";
const published = "2026-12-30";

export const metadata = buildMetadata({ title, description, path, type: "article", absoluteTitle: true });

/** Guide figures: one original example character worked through each step. */
const figureSizes = "(min-width: 768px) 736px, 100vw";
const Fig = (props: { src: StaticImageData; alt: string; caption: string }) => (
  <Illustration {...props} sizes={figureSizes} className="my-6" />
);

export default function GuidePage() {
  return (
    <>
      <JsonLd data={articleSchema({ title, description, path, published })} />
      <PageHeader
        crumbs={[{ name: "How to Create a Cartoon Character", path }]}
        title="How to Create a Cartoon Character"
        intro="A practical, step-by-step approach to designing an original character, from the first idea to a consistent model sheet."
        meta={<>Published {published} · Updated {siteConfig.contentUpdated}</>}
      />

      <article className="container-page py-12">
        <div className="prose-content">
          <p>
            Memorable cartoon characters rarely start with a drawing. They start with an idea of who the character
            is, and the drawing follows from that. The steps below follow the order many designers work in, but you
            will probably loop back and revise earlier steps as the character develops. You only need paper and a
            pencil, or any drawing app.
          </p>

          <nav aria-label="Steps in this guide" className="card p-5">
            <p className="font-semibold">In this guide</p>
            <ol className="mt-2">
              <li><a href="#purpose">Decide the purpose and audience</a></li>
              <li><a href="#personality">Define the personality</a></li>
              <li><a href="#shapes">Choose a shape language</a></li>
              <li><a href="#silhouette">Test the silhouette</a></li>
              <li><a href="#proportions">Exaggerate the proportions</a></li>
              <li><a href="#simplify">Simplify the details</a></li>
              <li><a href="#color">Pick a limited color palette</a></li>
              <li><a href="#expressions">Draw expressions and poses</a></li>
              <li><a href="#model-sheet">Make a model sheet</a></li>
              <li><a href="#original">Keep it original</a></li>
            </ol>
          </nav>

          <h2 id="purpose">1. Decide the purpose and audience</h2>
          <p>
            Write one or two sentences about where the character will live and who it is for. A mascot for a
            children&apos;s reading app, a lead in a comic for adults, and a background character in an animated
            short have different needs. The audience affects how simple the design should be, how expressive, and
            what tone it should strike.
          </p>
          <p>
            Also think about the medium. Characters for animation need to be drawn many times from many angles, so
            simple, repeatable shapes matter more than intricate detail. A single illustration can afford more detail.
          </p>

          <h2 id="personality">2. Define the personality</h2>
          <p>Before sketching, answer a few questions about the character:</p>
          <ul>
            <li><strong>What do they want?</strong> A clear goal drives every story. Wile E. Coyote wants to catch the Road Runner; that one want generates endless plots.</li>
            <li><strong>What is their flaw?</strong> Flaws create conflict and comedy: impatience, vanity, cowardice, overconfidence.</li>
            <li><strong>How do they react?</strong> Is their first response to a problem panic, a scheme, or a joke?</li>
            <li><strong>What makes them specific?</strong> A habit, a catchphrase, a favorite object, or an unusual job.</li>
          </ul>
          <p>
            Try summarizing the character in three adjectives, such as &ldquo;curious, clumsy, loyal&rdquo;. Every
            design decision that follows should support those three words.
          </p>
          <Fig
            src={imgPersonality}
            alt="Pencil sketches of an original fox character wearing goggles, shown happy, grumpy, and surprised"
            caption="Sketching a few emotions early helps you find the personality before you settle on details."
          />

          <h2 id="shapes">3. Choose a shape language</h2>
          <p>
            Shape language is the idea that basic shapes carry associations. Designers often build a character from
            one dominant shape, with smaller supporting shapes, to suggest personality before the character moves or
            speaks.
          </p>
          <Fig
            src={imgShapes}
            alt="Three original characters built from basic shapes: a round bear made of circles, a boxy robot made of squares, and a sly fox made of triangles"
            caption="Circles tend to read as friendly, squares as sturdy, and triangles as sharp or sneaky. These are conventions, not fixed rules."
          />
          <p>
            Mixing shapes creates contrast: a big, square body with a small round head can read as a gentle giant.
            Deliberately going against the convention, such as a round, cute-looking villain, can be a strong choice
            too, as long as it is intentional. For examples of how villains and heroes are often designed
            differently, see our page on <Link href="/categories/cartoon-villains">cartoon villains</Link>.
          </p>

          <h2 id="silhouette">4. Test the silhouette</h2>
          <p>
            Fill your sketch in solid black. If you can still tell who it is, and roughly what they are doing, the
            design has a strong silhouette. Distinctive outlines such as unusual ears, a particular hat, a tail, or a
            strong posture are what make characters recognizable at a glance and at small sizes.
          </p>
          <Fig
            src={imgSilhouette}
            alt="Four solid black silhouettes of different characters: a long-eared rabbit, a villain in a top hat with a cane, a fox, and a round bear"
            caption="Each silhouette is recognizable from its outline alone."
          />
          <p>
            If several of your sketches look the same in silhouette, push the differences: change the overall shape,
            vary the head-to-body ratio, or add one bold, defining feature.
          </p>

          <h2 id="proportions">5. Exaggerate the proportions</h2>
          <p>
            Cartoon characters are rarely drawn with realistic proportions. Exaggeration helps the audience read the
            character quickly:
          </p>
          <ul>
            <li><strong>Large head, big eyes, short limbs:</strong> reads as young, cute, or innocent.</li>
            <li><strong>Small head, broad chest, long arms:</strong> reads as strong or heavy.</li>
            <li><strong>Tall, thin, and angular:</strong> often reads as nervous, elegant, or sinister, depending on posture.</li>
          </ul>
          <p>
            Pick the one or two features that best express the personality and exaggerate those. Exaggerating
            everything equally tends to cancel the effect out.
          </p>
          <Fig
            src={imgProportions}
            alt="The same fox character drawn three ways: chibi with a big head, standard cartoon proportions, and tall and stylized"
            caption="Changing proportions changes how old, cute, or heroic a character feels."
          />

          <h2 id="simplify">6. Simplify the details</h2>
          <p>
            Remove anything that does not help the audience understand the character. Fewer lines make a design
            easier to draw consistently and easier to recognize. A good test: can you draw the character from
            memory in under a minute? If not, look for details to cut or combine.
          </p>

          <h2 id="color">7. Pick a limited color palette</h2>
          <p>
            Most memorable characters use only a few main colors. Start with one dominant color, one or two
            secondary colors, and a small accent. Check that the character stands out against the backgrounds it
            will appear on, and that it still reads in grayscale, since good contrast between areas matters more than
            the hues themselves.
          </p>
          <p>
            Color associations vary by culture and context, so treat them as starting points. Warm colors often feel
            energetic or friendly, cool colors calmer, and dark or desaturated palettes more serious.
          </p>
          <Fig
            src={imgColor}
            alt="The fox character in a three-color palette of teal, cream, and orange, next to the same drawing in grayscale with value swatches"
            caption="A small palette that still reads clearly in grayscale."
          />

          <h2 id="expressions">8. Draw expressions and poses</h2>
          <p>
            A character comes alive through how it reacts. Draw an expression sheet with at least six emotions, such
            as happy, sad, angry, surprised, scared, and smug. Then draw a few action poses that suit the
            personality: how does this character run, sit, or celebrate?
          </p>
          <p>
            Pay attention to the line of action, an imaginary curve running through the pose. A strong, clear curve
            makes a pose feel energetic; a stiff, straight line makes it feel static.
          </p>
          <Fig
            src={imgExpressions}
            alt="Expression sheet of the fox character showing happy, sad, angry, surprised, scared, and smug"
            caption="An expression sheet with six core emotions."
          />

          <h2 id="model-sheet">9. Make a model sheet</h2>
          <p>
            A model sheet, also called a character sheet, is a reference that keeps the character consistent. It
            usually includes:
          </p>
          <ul>
            <li>A turnaround: front, three-quarter, side, and back views at the same scale.</li>
            <li>Construction notes showing the basic shapes the character is built from.</li>
            <li>Height comparisons with other characters.</li>
            <li>Color swatches with exact values.</li>
            <li>Key expressions and poses.</li>
          </ul>
          <p>
            Studios have used model sheets since the early days of animation so that many artists can draw the same
            character the same way. They are just as useful if you are the only artist.
          </p>
          <Fig
            src={imgModelSheet}
            alt="Model sheet turnaround of the fox character from the front, three-quarter, side, and back, with head, chest, hip, and feet guide lines"
            caption="A turnaround keeps proportions consistent from every angle."
          />

          <h2 id="original">10. Keep it original</h2>
          <p>
            Studying existing characters is a great way to learn, but your final design should be your own. Famous
            characters are protected by copyright, and their names and designs are often registered trademarks. If a
            design is recognizably based on an existing character, using it commercially could infringe the
            owner&apos;s rights. When in doubt, ask a lawyer.
          </p>
          <p>
            A useful self-check is to show your design to someone without explanation and ask what it reminds them
            of. If the answer is a specific existing character, keep iterating.
          </p>

          <h2>Quick checklist</h2>
          <ul>
            <li>Can you describe the personality in three words?</li>
            <li>Is the character recognizable as a solid silhouette?</li>
            <li>Are one or two features clearly exaggerated?</li>
            <li>Can you draw it from memory in under a minute?</li>
            <li>Does it use a small, consistent color palette?</li>
            <li>Do you have an expression sheet and a turnaround?</li>
            <li>Is it clearly your own design?</li>
          </ul>
        </div>

        <div className="mt-12">
          <FinderCta
            title="Look for inspiration"
            text="Browse famous characters by role or species to see how different studios approached heroes, villains, and sidekicks."
          />
        </div>
      </article>
    </>
  );
}
