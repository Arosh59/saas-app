interface CompanionCardProps {
  id: string;
  name: string;
  topic: string;
  subject: string;
  duration: number; // in minutes
  color: string; // hex code or color name
}

const CompanionCard = ({ id, name, topic, subject, duration, color }:
  CompanionCardProps) => {
  return (
    <div>CompanionCard</div>
  )
}

export default CompanionCard