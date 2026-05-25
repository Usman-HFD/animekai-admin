import './Badge.css';

const colorMap = {
  completed: 'gray',
  'not yet aired': 'orange',
  'not_yet_aired': 'orange',
  open: 'red',
  fixed: 'green',
  new: 'red',
  pending: 'yellow',
  processing: 'blue',
  failed: 'red',
  visible: 'green',
  hidden: 'gray',
  spam: 'orange',
  deleted: 'red',
  active: 'green',
  admin: 'green',
  resolved: 'green',
  sub: 'green',
  dub: 'blue',
  scheduled: 'gray',
};

export default function Badge({ text, color }) {
  const resolvedColor = color || colorMap[text?.toLowerCase()] || 'gray';
  return (
    <span className={`badge badge-${resolvedColor}`}>
      {text}
    </span>
  );
}
