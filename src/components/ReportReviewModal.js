import React, { useState } from 'react';
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalTitle,
  ModalDescription,
} from './Modal';
import { Flag, AlertTriangle } from 'lucide-react';
import Spinner from './Spinner';

const MOTIVOS_PREDEFINIDOS = [
  'Contenido ofensivo',
  'Información falsa',
  'Spam',
];

export const ReportReviewModal = ({ open, onOpenChange, onConfirm, resenaId }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [motivo, setMotivo] = useState('');
  const [motivoSeleccionado, setMotivoSeleccionado] = useState('');

  const textoMotivo = motivoSeleccionado === 'Otro' || !motivoSeleccionado
    ? motivo
    : motivoSeleccionado;

  const motivoValido = textoMotivo.length >= 10 && textoMotivo.length <= 500;

  const handleSelectMotivo = (m) => {
    if (motivoSeleccionado === m) {
      setMotivoSeleccionado('');
    } else {
      setMotivoSeleccionado(m);
      if (m !== 'Otro') {
        setMotivo('');
      }
    }
  };

  const handleConfirm = async () => {
    if (!motivoValido) return;
    setIsSubmitting(true);
    try {
      await onConfirm(resenaId, textoMotivo);
      onOpenChange(false);
      setMotivo('');
      setMotivoSeleccionado('');
    } catch (error) {
      // El error ya se maneja en el componente padre
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    onOpenChange(false);
    setMotivo('');
    setMotivoSeleccionado('');
  };

  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <ModalContent className="max-w-md">
        <ModalHeader>
          <div className="flex items-center gap-2 sm:gap-3 mb-2">
            <div className="p-1.5 sm:p-2 rounded-full bg-red-500/20 border border-red-500/30 flex-shrink-0">
              <Flag className="h-4 w-4 sm:h-5 sm:w-5 text-red-400" />
            </div>
            <ModalTitle className="text-xl sm:text-2xl">Reportar Reseña</ModalTitle>
          </div>
          <ModalDescription className="text-left text-xs sm:text-sm">
            Selecciona un motivo o describe por qué reportas esta reseña.
          </ModalDescription>
        </ModalHeader>

        <div className="flex flex-col gap-5 sm:gap-6 py-3">
          <div className="flex flex-wrap gap-2">
            {MOTIVOS_PREDEFINIDOS.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => handleSelectMotivo(m)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  motivoSeleccionado === m
                    ? 'border-red-400 bg-red-500/20 text-red-400'
                    : 'border-white/20 bg-white/5 text-white/70 hover:bg-white/10'
                } border`}
              >
                {m}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleSelectMotivo('Otro')}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                motivoSeleccionado === 'Otro'
                  ? 'border-red-400 bg-red-500/20 text-red-400'
                  : 'border-white/20 bg-white/5 text-white/70 hover:bg-white/10'
              } border`}
            >
              Otro
            </button>
          </div>

          {(motivoSeleccionado === 'Otro' || !motivoSeleccionado) && (
            <div>
              <textarea
                value={motivo}
                onChange={(e) => setMotivo(e.target.value)}
                placeholder="Describe el motivo del reporte (mínimo 10 caracteres)..."
                maxLength={500}
                rows={3}
                className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white placeholder-white/30 backdrop-blur-md focus:border-red-400/50 focus:outline-none focus:ring-1 focus:ring-red-400/50 resize-none"
              />
              <p className="text-xs text-white/40 mt-1 text-right">
                {motivo.length}/500
              </p>
            </div>
          )}

          <div className="p-3 sm:p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
            <div className="flex items-start gap-2 sm:gap-3">
              <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-xs sm:text-sm font-medium text-yellow-400 mb-1">Antes de Reportar</p>
                <p className="text-xs text-white/70 leading-relaxed">
                  Tu reporte será revisado por un administrador. Si se determina que la reseña viola las normas de la comunidad, será eliminada y el autor recibirá un strike. Los reportes sin fundamento o con intención de perjudicar a otro usuario pueden generar sanciones en tu propia cuenta.
                </p>
              </div>
            </div>
          </div>
        </div>

        <ModalFooter>
          <button
            onClick={handleClose}
            disabled={isSubmitting}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-medium transition-colors border border-white/20 bg-white/5 text-white/80 hover:bg-white/10 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancelar
          </button>
          <button
            onClick={handleConfirm}
            disabled={isSubmitting || !motivoValido}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-bold transition-transform bg-red-500/20 border border-red-500/30 text-red-400 hover:bg-red-500/30 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {isSubmitting ? (
              <>
                <Spinner size={14} />
                Reportando...
              </>
            ) : (
              <>
                <Flag size={14} className="sm:w-4 sm:h-4" />
                Reportar reseña
              </>
            )}
          </button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default ReportReviewModal;
