import { PageHead } from '../ui.jsx';

export default function Privacy() {
  return (
    <>
      <PageHead eyebrow="Privacy policy" title="How we handle your details" />
      <div className="section wrap">
        <div className="prose">
          <p>Saida 1 collects only the information you give us through the join form: your name, age, email, phone number, a parent or guardian's name for scouts under 18, and any message you add.</p>
          <h2>What we use it for</h2>
          <p>We use it to reply to your enquiry, place the scout in the right unit and contact the family about meetings and camps. We never sell or share it outside the group and the Lebanese Scout Association.</p>
          <h2>Photos</h2>
          <p>Photos on this site were taken at group activities. If you would like a photo of you or your child removed, tell any unit leader and we will take it down.</p>
          <h2>Your rights</h2>
          <p>You can ask us at any time what we hold about you, and ask us to correct or delete it.</p>
        </div>
      </div>
    </>
  );
}
