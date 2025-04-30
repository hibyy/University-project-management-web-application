import { DocumentIcon, InValidStatus, ToImproveStatus, ValidStatus } from '../icons/projectIcons';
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
                return null;
        }
    };

    return (
        <div className="document-card">
            <DocumentIcon />
            <div className="document-content">
                <span>File:</span>
                <p>{document}</p>
            </div>
            <div className="document-status">
                {getStatusIcon()}
            </div>
        </div>
    );
}