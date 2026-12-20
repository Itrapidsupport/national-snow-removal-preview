import PageHero from '../components/PageHero'
import { PRIVACY, TERMS, type Block } from '../data/legal'

function Doc({ title, blocks }: { title: string; blocks: Block[] }) {
  const eff = blocks.find((b) => b[0] === 'eff')?.[1] as string | undefined
  return (
    <>
      <PageHero title={title} lede={eff ? <p className="m-0">{eff.replace('Effective Date:', 'Effective')}</p> : undefined} />
      <section className="wrap py-20 md:py-28">
        <div className="prose-n mx-auto max-w-[44rem] lg:ml-[calc(100%/12*4)] lg:mr-0">
          {blocks.map((b, i) => {
            if (b[0] === 'eff') return null
            if (b[0] === 'h2') return <h2 key={i}>{b[1]}</h2>
            if (b[0] === 'h3') return <h3 key={i}>{b[1]}</h3>
            if (b[0] === 'ul') return <ul key={i}>{b[1].map((x) => <li key={x}>{x}</li>)}</ul>
            return <p key={i}>{b[1]}</p>
          })}
        </div>
      </section>
    </>
  )
}

export const Privacy = () => <Doc title="Privacy policy" blocks={PRIVACY} />
export const Terms = () => <Doc title="Terms of use" blocks={TERMS} />
