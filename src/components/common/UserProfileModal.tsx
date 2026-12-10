// src/components/common/UserProfileModal.tsx
import React, { useState } from 'react';
import { X } from 'lucide-react';
import { authService } from '@/services/authService';
import { toast } from 'react-toastify';
import PasswordInput from '@/components/common/PasswordInput';
import PasswordChecklist from '@/components/common/PasswordChecklist';
import { isStrongPassword, STRONG_PASSWORD_MESSAGE } from '@/utils/password';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function UserProfileModal({ isOpen, onClose }: UserProfileModalProps) {
  const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Proteção extra: se já estiver carregando, não faça nada
    if (loading) return;

    if (!isStrongPassword(passwords.new)) {
      toast.error(STRONG_PASSWORD_MESSAGE);
      return;
    }

    if (passwords.new !== passwords.confirm) {
      toast.error('A nova senha e a confirmação não conferem.');
      return;
    }

    setLoading(true);

    try {
      await authService.changePassword(passwords.current, passwords.new);
      toast.success('Senha alterada com sucesso!');
      handleClose();
    } catch (error) {
      const apiErr = error as { response?: { data?: { message?: string } } };
      toast.error(apiErr.response?.data?.message || 'Ocorreu um erro ao atualizar a senha.');
      setLoading(false);
    }
  };

  const handleClose = () => {
    setPasswords({ current: '', new: '', confirm: '' });
    onClose();
  };

  const labelClass = 'block text-xs font-bold text-gray-500 mb-1.5 tracking-wide';
  const inputClass =
    'w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-200 focus:border-rose-400 transition-all text-sm';

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-fadeIn">

      {/* Container do Modal - Tamanho fixo similar ao de cadastro */}
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-slideInUp">

        {/* Cabeçalho Rosa idêntico ao 'image_a708ff.png' */}
        <div className="bg-rose-600 p-5 flex items-center justify-between text-white">
          <h2 className="text-lg font-bold tracking-tight">Alterar Senha</h2>
          <button
            type="button"
            onClick={handleClose}
            className="text-rose-200 hover:text-white transition-colors p-1 rounded-full hover:bg-rose-700"
            aria-label="Fechar"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Corpo do Formulário */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label htmlFor="current-password" className={labelClass}>
              SENHA ATUAL
            </label>
            <PasswordInput
              id="current-password"
              required
              value={passwords.current}
              onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="new-password" className={labelClass}>
              NOVA SENHA
            </label>
            <PasswordInput
              id="new-password"
              required
              value={passwords.new}
              onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
              className={inputClass}
            />
            <PasswordChecklist password={passwords.new} />
          </div>

          <div>
            <label htmlFor="confirm-password" className={labelClass}>
              CONFIRMAR NOVA SENHA
            </label>
            <PasswordInput
              id="confirm-password"
              required
              value={passwords.confirm}
              onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
              className={inputClass}
            />
          </div>

          {/* Rodapé com botões idênticos ao 'image_a708ff.png' */}
          <div className="flex justify-end gap-3 pt-6 mt-6 border-t border-gray-100">
            <button
              type="button"
              onClick={handleClose}
              className="px-8 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold text-sm hover:bg-gray-200 transition-colors active:scale-95"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className={`px-8 py-3 rounded-xl font-semibold text-sm transition-colors ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-rose-600 hover:bg-rose-700 text-white shadow-md'
                }`}
            >
              {loading ? 'Salvando...' : 'Salvar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
