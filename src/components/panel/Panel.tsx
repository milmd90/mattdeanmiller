import './panel.scss';

interface PanelProps {
  panelImage?: string;
  circle?: boolean;
  header?: string;
  description?: string;
  handleClick: () => void;
}

export default function Panel(props: PanelProps) {
  const panelImage = props.panelImage;
  const circularClass = props.circle ? 'circle' : '';
  const header = props.header || 'Panel Title';
  const description = props.description;

  return (
    <div className='panel' onClick={props.handleClick}>
      {panelImage && (
        <div className={`panel-image ${circularClass}`}>
          <img src={panelImage} />
        </div>
      )}
      <div className='panel-header'>
        <h4>{header}</h4>
      </div>
      {description && (
        <div className='panel-description'>
          <p>{description}</p>
        </div>
      )}
    </div>
  );
}
