import type { LinkRecord } from '../api';

interface Props {
  links: LinkRecord[];
  onRefresh: (code: string) => void;
  onDelete: (code: string) => void;
}

export function LinkList({ links, onRefresh, onDelete }: Props) {
  if (links.length === 0) {
    return <p className="empty">No links yet.</p>;
  }

  return (
    <table className="link-list">
      <thead>
        <tr>
          <th>Short link</th>
          <th>Target</th>
          <th>Clicks</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {links.map((link) => (
          <tr key={link.code}>
            <td>
              {link.shortUrl ? (
                <a href={link.shortUrl} target="_blank" rel="noreferrer">
                  {link.shortUrl}
                </a>
              ) : (
                link.code
              )}
            </td>
            <td className="target">{link.url}</td>
            <td>{link.clickCount ?? '-'}</td>
            <td className="actions">
              <button onClick={() => onRefresh(link.code)}>Refresh</button>
              <button onClick={() => onDelete(link.code)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
