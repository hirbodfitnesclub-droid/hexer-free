
import React, { useState, useRef } from 'react';
import { User } from '@supabase/supabase-js';
import { UserIcon, XIcon, ShieldIcon, BellIcon, MoonIcon, LogOutIcon, DownloadIcon, UploadIcon, CheckIcon } from './icons';
import { exportUserData, importUserData } from '../services/backupService';

interface ProfileModalProps {
    isOpen: boolean;
    onClose: () => void;
    user: User | null;
    signOut: () => void;
}

const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose, user, signOut }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [status, setStatus] = useState<{ type: 'success' | 'error' | 'loading' | null; message: string }>({ type: null, message: '' });

    if (!isOpen) return null;

    const handleExport = async () => {
        setStatus({ type: 'loading', message: 'در حال تهیه پشتیبان...' });
        try {
            await exportUserData();
            setStatus({ type: 'success', message: 'پشتیبان‌گیری با موفقیت انجام شد.' });
        } catch (error: any) {
            setStatus({ type: 'error', message: error.message || 'خطا در پشتیبان‌گیری' });
        }
    };

    const handleImportClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setStatus({ type: 'loading', message: 'در حال بازگردانی اطلاعات...' });
            try {
                await importUserData(e.target.files[0]);
                setStatus({ type: 'success', message: 'اطلاعات با موفقیت بازگردانی شد.' });
                // Reset input
                if (fileInputRef.current) fileInputRef.current.value = '';
                // Optional: Reload page or refresh data logic could be triggered here if passed as prop, 
                // but real-time subscriptions in App.tsx should handle UI updates automatically.
            } catch (error: any) {
                setStatus({ type: 'error', message: error.message || 'خطا در بازگردانی اطلاعات' });
            }
        }
    };

    return (
        <div 
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[60] p-4 transition-opacity duration-300"
            onClick={onClose}
        >
            <div 
                className="bg-gray-900 border border-white/10 rounded-3xl shadow-2xl w-full max-w-sm flex flex-col max-h-[85vh] overflow-hidden transform transition-all"
                onClick={e => e.stopPropagation()}
            >
                {/* Header */}
                <div className="relative bg-gradient-to-br from-indigo-900 to-purple-900 p-6 pt-10 text-center flex-shrink-0">
                    <button onClick={onClose} className="absolute top-4 right-4 p-1.5 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors">
                        <XIcon className="w-5 h-5" />
                    </button>
                    <div className="w-20 h-20 mx-auto bg-gray-950 rounded-full flex items-center justify-center border-4 border-gray-900 shadow-xl mb-3 relative group cursor-pointer">
                        <div className="absolute inset-0 bg-gradient-to-tr from-sky-500 to-fuchsia-500 rounded-full opacity-20 group-hover:opacity-40 transition-opacity"></div>
                        <span className="text-3xl font-bold text-white relative z-10">
                            {user?.email?.[0].toUpperCase() || <UserIcon className="w-10 h-10"/>}
                        </span>
                    </div>
                    <h3 className="text-white font-bold text-lg truncate px-4">{user?.email}</h3>
                    <div className="inline-block mt-2 px-3 py-1 bg-white/10 rounded-full text-[10px] font-semibold text-sky-200 border border-white/10">
                        نسخه رایگان
                    </div>
                </div>

                {/* Body */}
                <div className="p-6 pb-32 space-y-5 overflow-y-auto flex-1">
                    
                    {/* Status Message */}
                    {status.type && (
                        <div className={`p-3 rounded-xl text-xs font-medium flex items-center gap-2 ${
                            status.type === 'loading' ? 'bg-blue-500/10 text-blue-300' :
                            status.type === 'success' ? 'bg-green-500/10 text-green-300' :
                            'bg-red-500/10 text-red-300'
                        }`}>
                            {status.type === 'loading' && <div className="w-3 h-3 rounded-full border-2 border-current border-t-transparent animate-spin"></div>}
                            {status.type === 'success' && <CheckIcon className="w-4 h-4" />}
                            {status.message}
                        </div>
                    )}

                    {/* Dummy Info Section */}
                    <div className="space-y-3">
                        <div>
                            <label className="text-xs text-gray-500 mb-1 block">نام و نام خانوادگی</label>
                            <input disabled type="text" placeholder="نام خود را وارد کنید" className="w-full bg-gray-800/50 border border-white/5 rounded-lg px-3 py-2 text-sm text-gray-400 cursor-not-allowed" />
                        </div>
                    </div>

                    <div className="h-px bg-white/5 my-2"></div>

                    {/* Settings Placeholders */}
                    <div className="space-y-1">
                        <button disabled className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors group cursor-not-allowed opacity-60">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400 group-hover:text-indigo-300">
                                    <ShieldIcon className="w-5 h-5" />
                                </div>
                                <span className="text-sm text-gray-300">امنیت حساب</span>
                            </div>
                        </button>
                        <button disabled className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors group cursor-not-allowed opacity-60">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-yellow-500/10 rounded-lg text-yellow-400 group-hover:text-yellow-300">
                                    <BellIcon className="w-5 h-5" />
                                </div>
                                <span className="text-sm text-gray-300">اعلان‌ها</span>
                            </div>
                        </button>
                         <button disabled className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors group cursor-not-allowed opacity-60">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-sky-500/10 rounded-lg text-sky-400 group-hover:text-sky-300">
                                    <MoonIcon className="w-5 h-5" />
                                </div>
                                <span className="text-sm text-gray-300">ظاهر برنامه</span>
                            </div>
                        </button>
                    </div>

                    {/* Backup / Restore Section */}
                    <div className="grid grid-cols-2 gap-3 mt-4">
                         <input 
                            type="file" 
                            ref={fileInputRef} 
                            onChange={handleFileChange} 
                            accept=".json" 
                            className="hidden" 
                        />
                        <button 
                            onClick={handleExport}
                            disabled={status.type === 'loading'}
                            className="flex flex-col items-center justify-center gap-2 p-3 bg-gray-800 hover:bg-gray-700 rounded-xl transition-all border border-white/5 group disabled:opacity-50"
                        >
                            <DownloadIcon className="w-5 h-5 text-sky-400 group-hover:scale-110 transition-transform" />
                            <span className="text-xs font-semibold text-gray-300">پشتیبان (export)</span>
                        </button>
                        <button 
                            onClick={handleImportClick}
                            disabled={status.type === 'loading'}
                            className="flex flex-col items-center justify-center gap-2 p-3 bg-gray-800 hover:bg-gray-700 rounded-xl transition-all border border-white/5 group disabled:opacity-50"
                        >
                            <UploadIcon className="w-5 h-5 text-green-400 group-hover:scale-110 transition-transform" />
                            <span className="text-xs font-semibold text-gray-300">وارد کردن (import)</span>
                        </button>
                    </div>

                    <button 
                        onClick={signOut}
                        className="w-full flex items-center justify-center gap-2 p-3 mt-2 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 hover:bg-red-500/20 hover:text-red-300 transition-all font-semibold text-sm"
                    >
                        <LogOutIcon className="w-4 h-4" />
                        <span>خروج از حساب</span>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProfileModal;
