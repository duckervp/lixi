export type Lang = 'en' | 'vi';

export const translations = {
    en: {
        // Header
        headerCreate: 'Create',
        headerCampaigns: 'Campaigns',

        // Admin Guard
        adminTitle: 'Admin Access',
        adminSubtitle: 'Please enter the PIN to continue',
        adminUnlock: 'Unlock',
        adminIncorrectPin: 'Incorrect PIN',

        // Create Campaign (page.tsx)
        createSubtitle: 'Create a Fortune Campaign',
        createMinAmount: 'Min Amount',
        createMaxAmount: 'Max Amount',
        createQuantity: 'Quantity (Envelopes)',
        createButton: 'Create Campaign',
        createFooter: 'Happy New Year {year}',
        createError: 'Error creating campaign',

        // Campaign List (campaigns/page.tsx)
        campaignsTitle: 'All Campaigns',
        campaignsEmpty: 'No campaigns found.',
        campaignsCreateFirst: 'Create your first campaign',
        campaignLabel: 'Campaign',
        campaignBudgetRange: 'Budget Range',
        campaignTotalEnvelopes: 'Total Envelopes',
        campaignRemaining: 'Remaining',
        campaignViewDashboard: 'View Dashboard',

        // Dashboard (dashboard/[id]/page.tsx)
        dashboardTitle: 'Campaign Dashboard',
        dashboardStatistics: 'Statistics',
        dashboardTotalEnvelopes: 'Total Envelopes:',
        dashboardClaimed: 'Claimed:',
        dashboardRemaining: 'Remaining:',
        dashboardCreateNew: 'Create New Campaign',
        dashboardWinnersList: 'Winners List',
        dashboardNoClaimsYet: 'No claims yet.',
        dashboardWaiting: 'Waiting for the first lucky person...',

        // Claim page (claim/[id]/page.tsx)
        claimTitle: 'Claim Lucky Money',
        claimSubtitle: 'Fill in your details to receive your gift',
        claimName: 'Full Name',
        claimNamePlaceholder: 'Nguyen Van A',
        claimBank: 'Bank',
        claimBankAccount: 'Account Number',
        claimBankAccountPlaceholder: '0123456789',
        claimMessage: 'Message (Optional)',
        claimMessagePlaceholder: 'Happy New Year!',
        claimButton: 'Open Lucky Envelope',
        claimOpening: 'OPENING ENVELOPE...',
        claimCongrats: 'HAPPY NEW YEAR',
        claimReceived: 'You received',
        claimTransferNote: 'The amount will be transferred to your',
        claimTransferNote2: 'account as soon as possible!',
        claimErrorTitle: 'Oops!',
        claimErrorFooter: 'Happy New Year anyway!',
        claimEnded: 'Sorry, this campaign has ended! (No envelopes left)',
        claimConnError: 'Connection error',
        claimOtherBank: 'Other',
        claimPaused: 'This campaign is currently paused. Please check back later.',
        claimCancelled: 'This campaign has been cancelled.',

        // Dashboard — campaign actions
        dashboardStatusActive: 'Active',
        dashboardStatusPaused: 'Paused',
        dashboardStatusCancelled: 'Cancelled',
        dashboardPause: 'Pause Campaign',
        dashboardResume: 'Resume Campaign',
        dashboardCancel: 'Cancel Campaign',
        dashboardConfirmPause: 'Pause this campaign? New claims will be blocked until resumed.',
        dashboardConfirmResume: 'Resume this campaign? New claims will be allowed again.',
        dashboardConfirmCancel: 'Cancel this campaign permanently? This cannot be undone.',
        dashboardMarkTransferred: 'Mark as transferred',
        dashboardUnmarkTransferred: 'Unmark transferred',
        dashboardTransferred: 'Transferred',
    },
    vi: {
        // Header
        headerCreate: 'Tạo mới',
        headerCampaigns: 'Chiến dịch',

        // Admin Guard
        adminTitle: 'Khu vực quản trị',
        adminSubtitle: 'Vui lòng nhập mã PIN để tiếp tục',
        adminUnlock: 'Xác nhận',
        adminIncorrectPin: 'Mã PIN không đúng',

        // Create Campaign
        createSubtitle: 'Tạo chiến dịch lì xì mới',
        createMinAmount: 'Số tiền tối thiểu',
        createMaxAmount: 'Số tiền tối đa',
        createQuantity: 'Số lượng phong bì',
        createButton: 'Tạo chiến dịch',
        createFooter: 'Chúc Mừng Năm Mới {year}',
        createError: 'Lỗi khi tạo chiến dịch',

        // Campaign List
        campaignsTitle: 'Tất cả chiến dịch',
        campaignsEmpty: 'Chưa có chiến dịch nào.',
        campaignsCreateFirst: 'Tạo chiến dịch đầu tiên',
        campaignLabel: 'Chiến dịch',
        campaignBudgetRange: 'Khoảng tiền',
        campaignTotalEnvelopes: 'Tổng phong bì',
        campaignRemaining: 'Còn lại',
        campaignViewDashboard: 'Xem chi tiết',

        // Dashboard
        dashboardTitle: 'Quản lý chiến dịch',
        dashboardStatistics: 'Thống kê',
        dashboardTotalEnvelopes: 'Tổng số phong bì:',
        dashboardClaimed: 'Đã nhận:',
        dashboardRemaining: 'Còn lại:',
        dashboardCreateNew: 'Tạo chiến dịch mới',
        dashboardWinnersList: 'Danh sách người nhận',
        dashboardNoClaimsYet: 'Chưa có ai nhận lì xì.',
        dashboardWaiting: 'Đang chờ người may mắn đầu tiên...',

        // Claim page
        claimTitle: 'Nhận Lì Xì',
        claimSubtitle: 'Điền thông tin để nhận lộc đầu năm',
        claimName: 'Họ và Tên',
        claimNamePlaceholder: 'Nguyễn Văn A',
        claimBank: 'Ngân Hàng',
        claimBankAccount: 'Số Tài Khoản',
        claimBankAccountPlaceholder: '0123456789',
        claimMessage: 'Lời nhắn (Tùy chọn)',
        claimMessagePlaceholder: 'Chúc mừng năm mới!',
        claimButton: 'Mở Lì Xì Ngay',
        claimOpening: 'ĐANG MỞ LÌ XÌ...',
        claimCongrats: 'CHÚC MỪNG NĂM MỚI',
        claimReceived: 'Bạn nhận được',
        claimTransferNote: 'Số tiền sẽ được chuyển tới tài khoản',
        claimTransferNote2: 'của bạn sớm nhất!',
        claimErrorTitle: 'Rất tiếc!',
        claimErrorFooter: 'Chúc mừng năm mới nhé!',
        claimEnded: 'Rất tiếc, chương trình đã kết thúc! (Hết lượt)',
        claimConnError: 'Lỗi kết nối server',
        claimOtherBank: 'Khác',
        claimPaused: 'Chiến dịch đang tạm dừng. Vui lòng quay lại sau.',
        claimCancelled: 'Chiến dịch này đã bị hủy.',

        // Dashboard — campaign actions
        dashboardStatusActive: 'Đang hoạt động',
        dashboardStatusPaused: 'Tạm dừng',
        dashboardStatusCancelled: 'Đã hủy',
        dashboardPause: 'Tạm dừng',
        dashboardResume: 'Tiếp tục',
        dashboardCancel: 'Hủy chiến dịch',
        dashboardConfirmPause: 'Tạm dừng chiến dịch? Người dùng sẽ không thể nhận lì xì cho đến khi tiếp tục.',
        dashboardConfirmResume: 'Tiếp tục chiến dịch? Người dùng có thể nhận lì xì trở lại.',
        dashboardConfirmCancel: 'Hủy chiến dịch vĩnh viễn? Hành động này không thể hoàn tác.',
        dashboardMarkTransferred: 'Đánh dấu đã chuyển',
        dashboardUnmarkTransferred: 'Bỏ đánh dấu',
        dashboardTransferred: 'Đã chuyển',
    },
} as const;

export const WISHES: Record<Lang, string[]> = {
    en: [
        'May all your wishes come true',
        'Wishing you health and prosperity',
        'Fortune and success in the new year',
        'Abundant health and happiness',
        'May wealth flow to you',
        'Good luck all year long',
        'Success in all endeavors',
    ],
    vi: [
        'Vạn sự như ý',
        'An khang thịnh vượng',
        'Tấn tài tấn lộc',
        'Sức khỏe dồi dào',
        'Tiền vô như nước',
        'May mắn cả năm',
        'Công thành danh toại',
    ],
};

export type TranslationKey = keyof typeof translations.en;
