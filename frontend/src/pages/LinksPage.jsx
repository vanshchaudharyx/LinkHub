import { useCallback, useEffect, useState } from 'react';
import { Link2, Plus, RefreshCw } from 'lucide-react';
import {
  createLink,
  deleteLink,
  getLinks,
  reorderLinks,
  toggleLink,
  updateLink,
} from '../services/linkService';
import { parseApiError } from '../services/api';
import Alert from '../components/common/Alert';
import Button from '../components/common/Button';
import Spinner from '../components/common/Spinner';
import LinkCard from '../components/links/LinkCard';
import LinkFormModal from '../components/links/LinkFormModal';

const LinksPage = () => {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [actionError, setActionError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const [busyLinkIds, setBusyLinkIds] = useState({});
  const [reordering, setReordering] = useState(false);

  const [modalState, setModalState] = useState({
    isOpen: false,
    mode: 'create',
    link: null,
  });

  const showSuccess = useCallback((message) => {
    setActionError('');
    setSuccessMessage(message);
  }, []);

  const fetchLinks = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const response = await getLinks();
      setLinks(response.data.links || []);
    } catch (err) {
      const parsed = parseApiError(err, 'Unable to load your links.');
      setLoadError(parsed.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLinks();
  }, [fetchLinks]);

  const setLinkBusy = (id, busy) => {
    setBusyLinkIds((prev) => {
      if (busy) return { ...prev, [id]: true };
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const openCreateModal = () => {
    setActionError('');
    setSuccessMessage('');
    setModalState({ isOpen: true, mode: 'create', link: null });
  };

  const openEditModal = (link) => {
    setActionError('');
    setSuccessMessage('');
    setModalState({ isOpen: true, mode: 'edit', link });
  };

  const closeModal = () => {
    setModalState({ isOpen: false, mode: 'create', link: null });
  };

  const handleModalSubmit = async (payload) => {
    if (modalState.mode === 'edit' && modalState.link) {
      const response = await updateLink(modalState.link._id, payload);
      const updated = response.data.link;
      setLinks((prev) =>
        prev.map((item) => (item._id === updated._id ? updated : item))
      );
      showSuccess('Link updated successfully.');
    } else {
      const response = await createLink(payload);
      const created = response.data.link;
      setLinks((prev) => [...prev, created]);
      showSuccess('Link added successfully.');
    }
  };

  const handleToggle = async (id) => {
    if (busyLinkIds[id] || reordering) return;
    setActionError('');
    setSuccessMessage('');
    setLinkBusy(id, true);

    try {
      const response = await toggleLink(id);
      const updated = response.data.link;
      setLinks((prev) =>
        prev.map((item) => (item._id === updated._id ? updated : item))
      );
      showSuccess(updated.isActive ? 'Link enabled.' : 'Link disabled.');
    } catch (err) {
      const parsed = parseApiError(err, 'Unable to update link status.');
      setActionError(parsed.message);
    } finally {
      setLinkBusy(id, false);
    }
  };

  const handleDelete = async (id) => {
    if (busyLinkIds[id] || reordering) return;
    setActionError('');
    setSuccessMessage('');
    setLinkBusy(id, true);

    try {
      await deleteLink(id);
      setLinks((prev) => prev.filter((item) => item._id !== id));
      showSuccess('Link deleted successfully.');
    } catch (err) {
      const parsed = parseApiError(err, 'Unable to delete link.');
      setActionError(parsed.message);
    } finally {
      setLinkBusy(id, false);
    }
  };

  const handleMove = async (fromIndex, toIndex) => {
    if (reordering || toIndex < 0 || toIndex >= links.length) return;
    setActionError('');
    setSuccessMessage('');

    const reordered = [...links];
    const [moved] = reordered.splice(fromIndex, 1);
    reordered.splice(toIndex, 0, moved);
    const orderedIds = reordered.map((item) => item._id);

    setReordering(true);
    try {
      const response = await reorderLinks(orderedIds);
      // Use authoritative order returned by server; on error list stays untouched
      setLinks(response.data.links);
      showSuccess('Link order updated.');
    } catch (err) {
      const parsed = parseApiError(err, 'Unable to reorder links. Your previous order was kept.');
      setActionError(parsed.message);
    } finally {
      setReordering(false);
    }
  };

  const activeCount = links.filter((l) => l.isActive).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-violet-600">
            Manage
          </p>
          <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900">
            My Links
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {links.length > 0 ? (
              <>
                <span className="font-semibold text-slate-700">{links.length}</span>{' '}
                total ·{' '}
                <span className="font-semibold text-emerald-600">{activeCount}</span>{' '}
                active on your public profile
              </>
            ) : (
              'Add, edit, toggle, and reorder the links shown on your LinkHub.'
            )}
          </p>
        </div>

        <Button onClick={openCreateModal} className="shrink-0">
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add link
        </Button>
      </div>

      {/* Feedback Banners */}
      <Alert variant="error">{actionError}</Alert>
      <Alert variant="success">{successMessage}</Alert>

      {/* Content */}
      {loading ? (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-8 shadow-sm">
          <Spinner label="Loading your links..." />
        </div>
      ) : loadError ? (
        <div className="rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">
          <Alert variant="error" className="mx-auto max-w-md justify-center">
            {loadError}
          </Alert>
          <Button variant="secondary" size="sm" onClick={fetchLinks} className="mt-4">
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Try again
          </Button>
        </div>
      ) : links.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-violet-200 bg-white px-6 py-14 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
            <Link2 className="h-7 w-7" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-lg font-bold text-slate-900">
            No links yet
          </h2>
          <p className="mx-auto mt-1.5 max-w-sm text-sm text-slate-500">
            Add your first link—like your portfolio, GitHub, YouTube, or social
            profile—to start building your LinkHub.
          </p>
          <Button onClick={openCreateModal} className="mt-6">
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add your first link
          </Button>
        </section>
      ) : (
        <div className="space-y-3" aria-busy={reordering}>
          {links.map((link, index) => (
            <LinkCard
              key={link._id}
              link={link}
              index={index}
              total={links.length}
              busy={Boolean(busyLinkIds[link._id])}
              reordering={reordering}
              onEdit={openEditModal}
              onToggle={handleToggle}
              onDelete={handleDelete}
              onMoveUp={(i) => handleMove(i, i - 1)}
              onMoveDown={(i) => handleMove(i, i + 1)}
            />
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
      <LinkFormModal
        isOpen={modalState.isOpen}
        mode={modalState.mode}
        initialLink={modalState.link}
        onClose={closeModal}
        onSubmit={handleModalSubmit}
      />
    </div>
  );
};

export default LinksPage;
