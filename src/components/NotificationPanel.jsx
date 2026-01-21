import { CloseIcon } from './Icons'

const sampleNotifications = [
  {
    id: 1,
    title: 'Berkas Baru',
    message: 'Terdapat 3 berkas baru menunggu persetujuan',
    time: '5 menit lalu',
    read: false
  },
  {
    id: 2,
    title: 'Persetujuan Selesai',
    message: 'Berkas 0100-2025-001368 telah disetujui',
    time: '1 jam lalu',
    read: false
  },
  {
    id: 3,
    title: 'JR Care Update',
    message: 'Verifikasi JR Care untuk berkas 0100-2025-001365 selesai',
    time: '2 jam lalu',
    read: true
  },
  {
    id: 4,
    title: 'Reminder',
    message: 'Terdapat 2 berkas yang mendekati batas waktu',
    time: 'Kemarin',
    read: true
  }
]

export default function NotificationPanel({
  isOpen,
  onClose,
  onNotificationClick
}) {
  const unreadCount = sampleNotifications.filter(n => !n.read).length

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className={`fixed top-0 right-0 bottom-0 w-[20rem] bg-white z-50 shadow-xl transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="bg-[#004c98] px-[1rem] py-[1rem] flex items-center justify-between">
          <div className="flex items-center gap-[0.5rem]">
            <span className="font-['Inter'] font-bold text-[0.875rem] text-white">
              Notifikasi
            </span>
            {unreadCount > 0 && (
              <span className="bg-[#e43231] px-[0.5rem] py-[0.125rem] rounded-full font-['Inter'] font-bold text-[0.625rem] text-white">
                {unreadCount}
              </span>
            )}
          </div>
          <button onClick={onClose} className="p-[0.25rem]">
            <CloseIcon className="w-[1.25rem] h-[1.25rem] text-white" />
          </button>
        </div>

        {/* Notifications list */}
        <div className="overflow-y-auto h-[calc(100%-3.5rem)]">
          {sampleNotifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full py-[2rem]">
              <span className="text-[2rem] mb-[0.5rem]">🔔</span>
              <p className="font-['Inter'] text-[0.875rem] text-[#8f9395]">
                Tidak ada notifikasi
              </p>
            </div>
          ) : (
            sampleNotifications.map((notification) => (
              <button
                key={notification.id}
                onClick={() => {
                  onNotificationClick?.(notification)
                }}
                className={`w-full px-[1rem] py-[0.875rem] text-left border-b border-[#e0e1e1] hover:bg-[#f2f5ff] transition-colors ${
                  !notification.read ? 'bg-[#f2f5ff]' : ''
                }`}
              >
                <div className="flex items-start gap-[0.75rem]">
                  {!notification.read && (
                    <div className="w-[0.5rem] h-[0.5rem] bg-[#0880e7] rounded-full mt-[0.375rem] shrink-0" />
                  )}
                  <div className={!notification.read ? '' : 'ml-[1.25rem]'}>
                    <p className="font-['Inter'] font-semibold text-[0.75rem] text-[#323638]">
                      {notification.title}
                    </p>
                    <p className="font-['Inter'] text-[0.75rem] text-[#8f9395] mt-[0.25rem] line-clamp-2">
                      {notification.message}
                    </p>
                    <p className="font-['Inter'] text-[0.625rem] text-[#a7aaac] mt-[0.25rem]">
                      {notification.time}
                    </p>
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </>
  )
}
