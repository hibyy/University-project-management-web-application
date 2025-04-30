import { AddStatus, DocumentIcon, InValidStatus, ToImproveStatus, ValidStatus } from '../icons/projectIcons';
import './Document.css';

export default function Document({ document, status }) {
    const getStatusIcon = () => {
        switch (status) {
            case 'valid':
                return <ValidStatus />;
            case 'invalid':
                return <InValidStatus />;
            case 'to_improve':
                return <ToImproveStatus />;
            default:
                return <AddStatus />;
        }
    };

    return (
        <div className="document-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><DocumentIcon />
            <div className="document-content">
                <span>File:</span>
                <p>{document}</p>
            </div></div>
            <div className="document-status">
                {getStatusIcon()}
            </div>
        </div>
    );
}