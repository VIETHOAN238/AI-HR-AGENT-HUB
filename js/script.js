/**
         * ============================================================================
         * 1. CẤU HÌNH MÀU TẦNG & TEXTURE PHỐ VIỆT NAM ẤM ÁP, DỊU MẮT
         * ============================================================================
         */
        const TIER_COLORS = {
            1: { hex: '#0d9488', int: 0x0d9488, name: 'Tầng 1 • Tiếp Nhận & Chấm Công' },
            2: { hex: '#2563eb', int: 0x2563eb, name: 'Tầng 2 • Dữ Liệu Công & Ca Làm Việc' },
            3: { hex: '#7c3aed', int: 0x7c3aed, name: 'Tầng 3 • Lõi AI Agent & Tri Thức RAG' },
            4: { hex: '#059669', int: 0x059669, name: 'Tầng 4 • Động Cơ Tính Lương & Phúc Lợi' },
            5: { hex: '#d97706', int: 0xd97706, name: 'Tầng 5 • Tích Hợp & Quản Trị Điều Hành' }
        };

        const floorTexCache = {};
        const screenTexCache = {};
        const plaqueTexCache = {};

        function createVietnameseSidewalkTexture() {
            const canvas = document.createElement('canvas');
            canvas.width = 512;
            canvas.height = 512;
            const ctx = canvas.getContext('2d');

            ctx.fillStyle = '#c86849';
            ctx.fillRect(0, 0, 512, 512);

            const step = 64;
            for (let y = 0; y < 512; y += step) {
                for (let x = 0; x < 512; x += step) {
                    const isAlt = ((x / step) + (y / step)) % 2 === 0;
                    ctx.fillStyle = isAlt ? '#c46243' : '#cf7052';
                    ctx.fillRect(x + 2, y + 2, step - 4, step - 4);

                    ctx.strokeStyle = 'rgba(130, 55, 32, 0.42)';
                    ctx.lineWidth = 2;
                    ctx.strokeRect(x + 8, y + 8, step - 16, step - 16);
                }
            }

            ctx.fillStyle = '#eab308';
            ctx.fillRect(0, 440, 512, 22);
            ctx.strokeStyle = '#a16207';
            ctx.lineWidth = 2;
            ctx.strokeRect(0, 440, 512, 22);

            const tex = new THREE.CanvasTexture(canvas);
            tex.wrapS = THREE.RepeatWrapping;
            tex.wrapT = THREE.RepeatWrapping;
            tex.repeat.set(16, 2);
            tex.encoding = THREE.sRGBEncoding;
            tex.anisotropy = 4;
            return tex;
        }

        function createRoomFloorTexture(floorNum, roomCode) {
            const key = `${floorNum}_${roomCode}`;
            if (floorTexCache[key]) return floorTexCache[key];

            const canvas = document.createElement('canvas');
            canvas.width = 512;
            canvas.height = 512;
            const ctx = canvas.getContext('2d');
            const accent = TIER_COLORS[floorNum].hex;

            ctx.fillStyle = '#dfd4c4';
            ctx.fillRect(0, 0, 512, 512);

            ctx.strokeStyle = '#cbbca8';
            ctx.lineWidth = 2;
            for (let i = 0; i <= 512; i += 64) {
                ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
                ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke();
            }

            ctx.fillStyle = 'rgba(41, 37, 36, 0.08)';
            ctx.fillRect(42, 36, 428, 330);
            ctx.strokeStyle = accent;
            ctx.lineWidth = 5;
            ctx.strokeRect(42, 36, 428, 330);

            ctx.fillStyle = 'rgba(13, 148, 136, 0.14)';
            ctx.fillRect(0, 385, 512, 127);
            ctx.fillStyle = accent;
            ctx.fillRect(0, 385, 512, 6);

            const tex = new THREE.CanvasTexture(canvas);
            tex.encoding = THREE.sRGBEncoding;
            tex.anisotropy = 4;
            floorTexCache[key] = tex;
            return tex;
        }

        function createWallPlaqueTexture(room) {
            if (plaqueTexCache[room.id]) return plaqueTexCache[room.id];

            const canvas = document.createElement('canvas');
            canvas.width = 560;
            canvas.height = 112;
            const ctx = canvas.getContext('2d');
            const accent = TIER_COLORS[room.floor].hex;

            ctx.fillStyle = '#1c1917';
            ctx.fillRect(0, 0, 560, 112);

            ctx.fillStyle = accent;
            ctx.fillRect(0, 0, 20, 112);

            ctx.strokeStyle = accent;
            ctx.lineWidth = 3;
            ctx.strokeRect(2, 2, 556, 108);

            ctx.fillStyle = '#fbbf24';
            ctx.font = '900 25px JetBrains Mono, monospace';
            ctx.textAlign = 'left';
            ctx.fillText(`${room.roomCode} • TẦNG ${room.floor}`, 34, 42);

            ctx.fillStyle = '#fef3c7';
            ctx.font = '700 22px Be Vietnam Pro, sans-serif';
            ctx.fillText(room.shortName, 34, 84);

            const tex = new THREE.CanvasTexture(canvas);
            tex.encoding = THREE.sRGBEncoding;
            tex.anisotropy = 4;
            plaqueTexCache[room.id] = tex;
            return tex;
        }

        function createScreenTexture(type) {
            if (screenTexCache[type]) return screenTexCache[type];

            const canvas = document.createElement('canvas');
            canvas.width = 512;
            canvas.height = 320;
            const ctx = canvas.getContext('2d');

            function roundRect(x, y, w, h, r, fill, stroke) {
                ctx.beginPath();
                ctx.roundRect(x, y, w, h, r);
                if (fill) { ctx.fillStyle = fill; ctx.fill(); }
                if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
            }

            if (type === 'faceid' || type === 'faceid_ok' || type === 'faceid_err' || type === 'faceid_vip' || type === 'faceid_checkout') {
                const isOk = (type === 'faceid_ok' || type === 'faceid_vip' || type === 'faceid_checkout');
                const isErr = (type === 'faceid_err');
                ctx.fillStyle = isErr ? '#450a0a' : (type === 'faceid_vip' ? '#451a03' : (type === 'faceid_checkout' ? '#431407' : (isOk ? '#042f2e' : '#081426')));
                ctx.fillRect(0, 0, 512, 320);

                ctx.fillStyle = isErr ? '#dc2626' : (type === 'faceid_vip' ? '#d97706' : (type === 'faceid_checkout' ? '#ea580c' : (isOk ? '#10b981' : '#0d9488')));
                ctx.fillRect(0, 0, 512, 44);
                ctx.fillStyle = '#ffffff';
                ctx.font = '800 18px Be Vietnam Pro, sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText('FACE ID LIVENESS 3D • CHẤM CÔNG AI', 256, 29);

                const frameCol = isErr ? '#f87171' : (type === 'faceid_vip' ? '#fbbf24' : (type === 'faceid_checkout' ? '#fb923c' : (isOk ? '#34d399' : '#2dd4bf')));
                ctx.strokeStyle = frameCol;
                ctx.lineWidth = 4;
                ctx.strokeRect(175, 62, 162, 155);

                ctx.fillStyle = isErr ? 'rgba(248,113,113,0.28)' : (type === 'faceid_vip' ? 'rgba(251,191,36,0.28)' : (isOk ? 'rgba(52,211,153,0.28)' : 'rgba(45,212,191,0.22)'));
                ctx.beginPath(); ctx.arc(256, 122, 30, 0, Math.PI * 2); ctx.fill();
                ctx.beginPath(); ctx.arc(256, 188, 46, Math.PI, 0); ctx.fill();

                roundRect(22, 236, 468, 60, 10, isErr ? '#7f1d1d' : (type === 'faceid_vip' ? '#78350f' : (type === 'faceid_checkout' ? '#7c2d12' : (isOk ? '#065f46' : '#0f294a'))), frameCol);
                ctx.fillStyle = isErr ? '#fecaca' : (type === 'faceid_vip' ? '#fde68a' : (isOk ? '#a7f3d0' : '#99f6e4'));
                ctx.font = '800 15px Be Vietnam Pro, sans-serif';
                ctx.fillText(
                    isErr ? '⚠ LỖI ĐỒNG BỘ FACEID CA SÁNG' :
                    (type === 'faceid_vip' ? '★ KHÁCH VIP XÁC THỰC THÀNH CÔNG • MỞ CỔNG 90°' :
                    (type === 'faceid_checkout' ? '✓ CHECK-OUT TAN LÀM 17:32 • CHÚC VỀ AN TOÀN' :
                    (isOk ? '✓ CHECK-IN BỔ SUNG +0.5 CÔNG • MỞ CỔNG 90°' : 'SẴN SÀNG QUÉT KHUÔN MẶT TỐC ĐỘ CAO'))),
                    256, 272
                );

            } else if (type === 'kiosk' || type === 'kiosk_reply' || type === 'kiosk_vip') {
                const isReply = (type === 'kiosk_reply' || type === 'kiosk_vip');
                ctx.fillStyle = '#090f1e';
                ctx.fillRect(0, 0, 512, 320);
                ctx.fillStyle = type === 'kiosk_vip' ? '#d97706' : (isReply ? '#7c3aed' : '#0d9488');
                ctx.fillRect(0, 0, 512, 46);
                ctx.fillStyle = '#ffffff';
                ctx.font = '800 17px Be Vietnam Pro, sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText(
                    type === 'kiosk_vip' ? 'TRẢI NGHIỆM KHÁCH DOANH NGHIỆP VIP' :
                    (isReply ? 'AI HR AGENT • TRÍCH DẪN LUẬT BHXH' : 'TRẠM KIOSK TRA CỨU NHÂN SỰ 24/7'),
                    256, 30
                );

                const items = type === 'kiosk_vip' ? [
                    { t: '★ Chào mừng CEO Khách Doanh Nghiệp!', c: '#92400e' },
                    { t: '✓ Tốc độ quét FaceID & đồng bộ công: 0.25s', c: '#047857' },
                    { t: '✓ AI RAG giải đáp chính sách HR: 0.80s', c: '#0369a1' }
                ] : (isReply ? [
                    { t: '✓ Nghỉ thai sản: 06 tháng (100% lương BHXH)', c: '#5b21b6' },
                    { t: '✓ Trợ cấp 1 lần: 02 lần lương cơ sở / con', c: '#047857' },
                    { t: '✓ Mức đóng BHXH NLĐ: 10.5% (8%+1.5%+1%)', c: '#0369a1' }
                ] : [
                    { t: '1. Quỹ phép năm còn lại: 11.5 ngày', c: '#0f766e' },
                    { t: '2. Bảng công tháng: 22 công + 12h OT Lễ', c: '#047857' },
                    { t: '3. Hỏi AI HR Agent về Thai sản / Thuế', c: '#b45309' }
                ]);
                items.forEach((it, i) => {
                    roundRect(24, 68 + i * 78, 464, 62, 10, it.c, '#ffffff33');
                    ctx.textAlign = 'left';
                    ctx.fillStyle = '#ffffff';
                    ctx.font = '700 15px Be Vietnam Pro, sans-serif';
                    ctx.fillText(it.t, 42, 104 + i * 78);
                });

            } else if (type === 'shift_gps') {
                ctx.fillStyle = '#090f1e';
                ctx.fillRect(0, 0, 512, 320);
                ctx.fillStyle = '#2563eb';
                ctx.fillRect(0, 0, 512, 44);
                ctx.fillStyle = '#ffffff';
                ctx.font = '800 18px Be Vietnam Pro, sans-serif';
                ctx.textAlign = 'left';
                ctx.fillText('ĐỒNG BỘ LOG VÂN TAY • GPS & CA OT', 18, 29);

                const rows = [
                    'LOG FACEID P102  : 1,240 NV | Sync 99.9%',
                    'CA TĂNG CA LỄ    :   142 NV | Hệ số 300%',
                    'ĐƠN OT CHỜ DUYỆT :    18 Đơn | Đang khớp',
                    'QUỸ PHÉP NĂM     :  100% Khớp sổ cái'
                ];
                rows.forEach((r, i) => {
                    roundRect(20, 64 + i * 60, 472, 48, 8, '#1e293b', '#60a5fa');
                    ctx.fillStyle = '#93c5fd';
                    ctx.font = 'bold 15px JetBrains Mono, monospace';
                    ctx.fillText(r, 34, 93 + i * 60);
                });

            } else if (type === 'rag_ai') {
                ctx.fillStyle = '#0b1024';
                ctx.fillRect(0, 0, 512, 320);
                ctx.fillStyle = '#7c3aed';
                ctx.fillRect(0, 0, 512, 44);
                ctx.fillStyle = '#ffffff';
                ctx.font = '800 18px Be Vietnam Pro, sans-serif';
                ctx.textAlign = 'left';
                ctx.fillText('LÕI AI ORCHESTRATOR & TRI THỨC RAG', 18, 29);

                const nodes = [
                    { txt: 'RAG Vector DB: Bộ Luật LĐ 2019 + Luật BHXH', col: '#c4b5fd' },
                    { txt: 'AI Orchestrator: Định tuyến đa tác tử 0.8s', col: '#38bdf8' },
                    { txt: 'LLM Tiếng Việt: Độ chính xác trích dẫn 99.9%', col: '#34d399' }
                ];
                nodes.forEach((n, i) => {
                    roundRect(22, 68 + i * 76, 468, 60, 10, '#1e1b4b', n.col);
                    ctx.fillStyle = n.col;
                    ctx.font = 'bold 15px Be Vietnam Pro, sans-serif';
                    ctx.fillText(n.txt, 38, 103 + i * 76);
                });

            } else if (type === 'payroll' || type === 'payroll_vip') {
                const isVip = (type === 'payroll_vip');
                ctx.fillStyle = '#090f1e';
                ctx.fillRect(0, 0, 512, 320);
                ctx.fillStyle = isVip ? '#d97706' : '#059669';
                ctx.fillRect(0, 0, 512, 44);
                ctx.fillStyle = '#ffffff';
                ctx.font = '800 17px Be Vietnam Pro, sans-serif';
                ctx.textAlign = 'left';
                ctx.fillText(isVip ? 'DEMO BẢNG LƯƠNG DOANH NGHIỆP KHÁCH HÀNG' : 'ĐỘNG CƠ TÍNH LƯƠNG • THUẾ & BHXH', 18, 29);

                ctx.fillStyle = '#064e3b';
                ctx.fillRect(16, 56, 480, 34);
                ctx.fillStyle = '#6ee7b7';
                ctx.font = '800 13px JetBrains Mono, monospace';
                ctx.fillText('MÃ NV | BỘ PHẬN     | CÔNG | OT   | THỰC LĨNH', 24, 78);

                const rows = isVip ? [
                    'VIP01 | Khối Vận Hành (120 NV) | 200% | Đã khớp',
                    'VIP02 | Khối Kho Vận  (140 NV) | 150% | Đã khớp',
                    'VIP03 | Khối Bán Hàng ( 90 NV) | 300% | Đã khớp',
                    'TỔNG  | 350+ Nhân sự Khách hàng | 100% Tự động',
                    'TRẠNG THÁI: Sẵn sàng xuất phiếu lương & BHXH'
                ] : [
                    'NV01  | Đức Huy     |  22  | 300% | 24.090.000đ',
                    'NV02  | Minh Anh    |  22  | 150% | 17.850.000đ',
                    'NV03  | Hoàng Nam   |  22  | 200% | 26.400.000đ',
                    'NV04  | Ngọc Mai    |  22  | 100% | 18.900.000đ',
                    'NV05  | Tuấn Anh    |  22  | 200% | 24.500.000đ'
                ];
                rows.forEach((r, idx) => {
                    const ry = 98 + idx * 40;
                    roundRect(16, ry, 480, 34, 6, idx % 2 === 0 ? '#0f172a' : '#1e293b', '#10b98144');
                    ctx.fillStyle = isVip && idx >= 3 ? '#fde68a' : '#ecfdf5';
                    ctx.font = 'bold 13px JetBrains Mono, monospace';
                    ctx.fillText(r, 24, ry + 22);
                });

            } else if (type === 'exec_sec' || type === 'contract_vip') {
                const isContract = (type === 'contract_vip');
                ctx.fillStyle = '#090f1e';
                ctx.fillRect(0, 0, 512, 320);
                ctx.fillStyle = isContract ? '#059669' : '#d97706';
                ctx.fillRect(0, 0, 512, 44);
                ctx.fillStyle = '#ffffff';
                ctx.font = '800 17px Be Vietnam Pro, sans-serif';
                ctx.textAlign = 'left';
                ctx.fillText(isContract ? 'HỢP ĐỒNG ĐIỆN TỬ • TRIỂN KHAI AI HR HUB' : 'CLOUD API GATEWAY • AES-256 & HR BI', 20, 29);

                if (isContract) {
                    roundRect(24, 64, 464, 165, 12, '#0f172a', '#fbbf24');
                    ctx.fillStyle = '#fde68a';
                    ctx.font = '800 16px Be Vietnam Pro, sans-serif';
                    ctx.fillText('GÓI GIẢI PHÁP: AI HR ENTERPRISE FULL-SUITE', 42, 98);
                    ctx.fillStyle = '#e2e8f0';
                    ctx.font = '600 14px Be Vietnam Pro, sans-serif';
                    ctx.fillText('• Chấm công FaceID 3D + Tự động tính lương OT', 42, 130);
                    ctx.fillText('• Trợ lý AI RAG Luật Lao Động & BHXH 24/7', 42, 158);
                    ctx.fillText('• Bảo mật dữ liệu chuẩn AES-256 & Cloud API', 42, 186);
                    roundRect(24, 244, 464, 54, 10, '#065f46', '#34d399');
                    ctx.fillStyle = '#a7f3d0';
                    ctx.font = '900 17px Be Vietnam Pro, sans-serif';
                    ctx.textAlign = 'center';
                    ctx.fillText('✓ ĐÃ KÝ KẾT & KÍCH HOẠT HỆ THỐNG', 256, 277);
                } else {
                    const bars = [72, 98, 86, 128, 152, 175];
                    const barCols = ['#0d9488', '#3b82f6', '#8b5cf6', '#10b981', '#38bdf8', '#fbbf24'];
                    bars.forEach((bh, i) => {
                        const bx = 42 + i * 74;
                        const by = 286 - bh;
                        roundRect(bx, by, 46, bh, 6, barCols[i], null);
                        ctx.fillStyle = '#cbd5e1';
                        ctx.font = '700 13px JetBrains Mono, monospace';
                        ctx.fillText(`T${i + 7}`, bx + 12, 308);
                    });
                }
            }

            const tex = new THREE.CanvasTexture(canvas);
            tex.encoding = THREE.sRGBEncoding;
            tex.anisotropy = 4;
            screenTexCache[type] = tex;
            return tex;
        }

        function createMonitorMaterial(type) {
            const tex = createScreenTexture(type);
            return new THREE.MeshStandardMaterial({
                map: tex,
                emissiveMap: tex,
                emissive: new THREE.Color(0xffffff),
                emissiveIntensity: 0.34,
                roughness: 0.3
            });
        }

        /**
         * ============================================================================
         * 2. DỮ LIỆU 5 TẦNG • 15 PHÒNG BAN CHỨC NĂNG CHI TIẾT
         * ============================================================================
         */
        const ROOMS_DATA = [
            // TẦNG 1
            { id: 'p101', roomCode: 'P101', floor: 1, bay: 0, shortName: 'Sảnh Lễ Tân & Tiếp Đón VIP', title: 'P101 • Sảnh Lễ Tân & Tiếp Đón VIP', screen: 'kiosk', prop: 'helpdesk', lead: 'Lễ tân Lan (Nữ)', role: 'Chuyên viên Lễ tân & Tiếp đón VIP', input: 'Khách doanh nghiệp (CEO/Chủ DN) hoặc nhân viên đến sảnh chính Tầng 1.', process: 'Lễ tân Lan chào đón, xác nhận lịch hẹn và cấp thẻ VIP phát sáng định danh.', output: 'Hướng dẫn khách trải nghiệm khu vực FaceID P102 & Kiosk P103.', tools: ['VIP Reception Desk', 'Smart VIP Badge', 'Voice Copilot'] },
            { id: 'p102', roomCode: 'P102', floor: 1, bay: 1, shortName: 'Cổng Chấm Công FaceID AI', title: 'P102 • Cổng Chấm Công FaceID AI', screen: 'faceid', prop: 'faceid', lead: 'Đức Huy (Nam)', role: 'Chuyên viên Chấm công AI & OT', input: 'Khuôn mặt nhân viên (Check-in / Check-out tan làm / Chấm lại) đi qua cổng Turnstile.', process: 'Nhận diện khuôn mặt Liveness 3D trong 0.25s, tự động bật cảnh báo nếu thiếu log.', output: 'Mở thanh chắn barrier xoay 90° và truyền dữ liệu qua trục cáp quang lên Tầng 2.', tools: ['Optical Turnstile 90°', 'Vertical Laser FaceID', 'Liveness 3D'] },
            { id: 'p103', roomCode: 'P103', floor: 1, bay: 2, shortName: 'Trạm Kiosk Tra Cứu Nhân Sự 24/7', title: 'P103 • Trạm Kiosk Tra Cứu Nhân Sự 24/7', screen: 'kiosk', prop: 'kiosk', lead: 'Thu Hà (Nữ)', role: 'Chuyên viên Tư vấn Chính sách HR', input: 'Thao tác chạm trực tiếp trên 2 trụ Kiosk cảm ứng phát sáng.', process: 'Truy vấn trực tiếp AI HR Agent kiểm tra quỹ phép năm, giờ OT và giải đáp chính sách.', output: 'Hiển thị tức thời bảng công cá nhân và kết quả giải đáp từ AI.', tools: ['2x Touch Kiosks', 'Leave Balance', '24/7 Self-Service'] },

            // TẦNG 2
            { id: 'p201', roomCode: 'P201', floor: 2, bay: 0, shortName: 'Đồng Bộ Log Vân Tay/GPS', title: 'P201 • Đồng Bộ Log Vân Tay/GPS', screen: 'shift_gps', prop: 'telemetry', lead: 'Tuấn Anh (Nam)', role: 'Dev Tích hợp Hệ thống & Log Công', input: 'Log chấm công từ cổng FaceID P102, máy vân tay chi nhánh và định vị GPS.', process: 'Đối chiếu hàng đợi dữ liệu, sửa lỗi nghẽn đồng bộ ca sáng.', output: 'Làm sạch 100% dữ liệu công thô trước khi chuyển sang tính ca.', tools: ['Server Rack', 'GPS Telemetry', 'Sync Queue Monitor'] },
            { id: 'p202', roomCode: 'P202', floor: 2, bay: 1, shortName: 'Quản Lý Ca Kíp & Tăng Ca OT', title: 'P202 • Quản Lý Ca Kíp & Tăng Ca OT', screen: 'shift_gps', prop: 'desk_dual', lead: 'Minh Anh (Nữ)', role: 'Chuyên viên C&B & Ca Tăng Ca OT', input: 'Lịch phân ca hành chính, ca trực lễ và đơn đăng ký tăng ca OT.', process: 'Đối soát giờ làm thêm thực tế với đơn OT 150%, 200%, 300% đã duyệt.', output: 'Chốt chính xác bảng giờ tăng ca gửi sang Động cơ tính lương Tầng 4.', tools: ['Shift Matrix', 'OT Auto-Matcher', 'Overtime Rule Engine'] },
            { id: 'p203', roomCode: 'P203', floor: 2, bay: 2, shortName: 'Xử Lý Đơn Nghỉ Phép & Giải Trình', title: 'P203 • Xử Lý Đơn Nghỉ Phép & Giải Trình', screen: 'shift_gps', prop: 'desk_dual', lead: 'Thu Hà (Nữ)', role: 'Chuyên viên Quản lý Phép & Giải trình', input: 'Đơn nghỉ phép năm, nghỉ thai sản, giải trình quên chấm công.', process: 'Tự động trừ quỹ phép năm và đối chiếu quy chế công ty.', output: 'Cập nhật trạng thái công hợp lệ lên hệ thống tính lương.', tools: ['Leave Workflow', 'Auto-Approval', 'Attendance Audit'] },

            // TẦNG 3
            { id: 'p301', roomCode: 'P301', floor: 3, bay: 0, shortName: 'Kho Tri Thức Luật & Chính Sách RAG', title: 'P301 • Kho Tri Thức Luật & Chính Sách RAG', screen: 'rag_ai', prop: 'rag_crystals', lead: 'Thu Hà (Nữ)', role: 'Chuyên viên Tri thức & Pháp chế HR', input: 'Bộ luật Lao động 2019, Luật BHXH 2024, quy chế nội bộ doanh nghiệp.', process: 'Mã hóa ngữ nghĩa văn bản pháp luật vào các trụ pha lê Vector DB.', output: 'Cung cấp trích dẫn điều khoản chính xác trong 80ms cho Lõi AI P302.', tools: ['RAG Vector Crystals', 'Labor Law Index', 'Policy Updater'] },
            { id: 'p302', roomCode: 'P302', floor: 3, bay: 1, shortName: 'Lõi Điều Phối AI Orchestrator', title: 'P302 • Lõi Điều Phối AI Orchestrator', screen: 'rag_ai', prop: 'hologram', lead: 'Hoàng Nam (Nam)', role: 'Kỹ sư Trưởng AI Orchestrator', input: 'Truy vấn của nhân viên, khách VIP hoặc cảnh báo quá tải giờ cao điểm.', process: 'Quả cầu Hologram 3D trung tâm định tuyến đa tác tử tới RAG & Payroll trong 0.8s.', output: 'Tổng hợp câu trả lời mạch lạc kèm số liệu tính toán chính xác.', tools: ['3D Holographic AI Core', 'Multi-Agent Router', '0.8s Response'] },
            { id: 'p303', roomCode: 'P303', floor: 3, bay: 2, shortName: 'Huấn Luyện & Tối Ưu Mô Hình LLM', title: 'P303 • Huấn Luyện & Tối Ưu Mô Hình LLM', screen: 'rag_ai', prop: 'desk_dual', lead: 'Hoàng Nam (Nam)', role: 'Kỹ sư Tối ưu Mô hình LLM', input: 'Bộ dữ liệu kiểm thử nghiệp vụ HR tiếng Việt và lưu lượng truy vấn giờ cao điểm.', process: 'Cân bằng tải GPU, tinh chỉnh chống ảo giác AI (Guardrails).', output: 'Duy trì độ tin cậy 99.9% và phản hồi dưới 0.8 giây.', tools: ['Vietnamese HR LLM', 'Load Balancer', 'Hallucination Guard'] },

            // TẦNG 4
            { id: 'p401', roomCode: 'P401', floor: 4, bay: 0, shortName: 'Động Cơ Tính Lương Tự Động (C&B)', title: 'P401 • Động Cơ Tính Lương Tự Động (C&B)', screen: 'payroll', prop: 'payroll_engine', lead: 'Minh Anh (Nữ)', role: 'Trưởng nhóm C&B & Tính Lương', input: 'Bảng công chuẩn từ Tầng 2, phụ cấp và số giờ tăng ca OT 150%-300%.', process: 'Chạy công thức tính lương tự động (Batch Payroll) cho toàn bộ nhân sự.', output: 'Xuất bảng lương Gross/Net chính xác và đóng dấu phê duyệt.', tools: ['Batch Payroll Engine', 'OT Formula Core', 'Auto Recalc'] },
            { id: 'p402', roomCode: 'P402', floor: 4, bay: 1, shortName: 'Thuế TNCN, BHXH & Giảm Trừ', title: 'P402 • Thuế TNCN, BHXH & Giảm Trừ', screen: 'payroll', prop: 'desk_dual', lead: 'Ngọc Mai (Nữ)', role: 'Chuyên viên Kiểm toán Lương & BHXH', input: 'Thu nhập chịu thuế, giảm trừ gia cảnh (11tr + 4.4tr) & BHXH 10.5%.', process: 'Áp dụng biểu thuế lũy tiến 7 bậc và tính trợ cấp thai sản/thưởng KPI.', output: 'Hoàn thiện bảng kê khấu trừ thuế và quyền lợi bảo hiểm từng nhân sự.', tools: ['7-Tier Tax Engine', 'BHXH 10.5% Calc', 'Deduction Manager'] },
            { id: 'p403', roomCode: 'P403', floor: 4, bay: 2, shortName: 'Kiểm Toán & Xuất Phiếu Lương', title: 'P403 • Kiểm Toán & Xuất Phiếu Lương', screen: 'payroll', prop: 'desk_stamp', lead: 'Ngọc Mai (Nữ)', role: 'Chuyên viên Kiểm toán & e-Payslip', input: 'Bảng lương đã tính từ P401 và hồ sơ đối soát chấm công bổ sung.', process: 'Kiểm toán chéo từng dòng lương và đóng dấu mộc xanh phê duyệt.', output: 'Phát hành phiếu lương điện tử e-Payslip bảo mật cho nhân viên.', tools: ['Payroll Auditor', 'Digital Green Stamp', 'e-Payslip Portal'] },

            // TẦNG 5
            { id: 'p501', roomCode: 'P501', floor: 5, bay: 0, shortName: 'Tích Hợp ERP, Ngân Hàng & Bảo Mật AES-256', title: 'P501 • Tích Hợp ERP, Ngân Hàng & Bảo Mật AES-256', screen: 'exec_sec', prop: 'security_vault', lead: 'Quốc Bảo (Nam)', role: 'Quản trị Bảo mật & Server Cloud', input: 'Luồng Webhook FaceID, API ngân hàng chi lương, ERP và nhật ký truy cập.', process: 'Kích hoạt khiên Zero-Trust, mã hóa AES-256 và tự động mở rộng cụm Cloud.', output: 'Bảo vệ tuyệt đối dữ liệu nhân sự và đảm bảo uptime 99.99%.', tools: ['Cloud Auto-Scale', 'AES-256 Vault', 'Zero-Trust Shield'] },
            { id: 'p502', roomCode: 'P502', floor: 5, bay: 1, shortName: 'Phân Tích Dữ Liệu Nhân Sự (HR BI)', title: 'P502 • Phân Tích Dữ Liệu Nhân Sự (HR BI)', screen: 'exec_sec', prop: 'chro_bi', lead: 'Khánh Linh (Nữ)', role: 'Chuyên gia Phân tích HR BI', input: 'Dữ liệu tổng hợp quỹ lương, chi phí tăng ca OT, tỷ lệ chuyên cần và KPI.', process: 'Trực quan hóa biểu đồ cột 3D nổi và dự báo biến động ngân sách nhân sự.', output: 'Cung cấp báo cáo điều hành thời gian thực cho Ban Giám Đốc.', tools: ['3D HR BI Chart', 'Budget Forecaster', 'KPI Analytics'] },
            { id: 'p503', roomCode: 'P503', floor: 5, bay: 2, shortName: 'Phòng Giám Đốc Điều Hành & Tiếp Khách VIP', title: 'P503 • Phòng Giám Đốc Điều Hành & Tiếp Khách VIP', screen: 'exec_sec', prop: 'exec_vip_room', lead: 'CEO Minh (Nam)', role: 'Giám Đốc Điều Hành (CEO)', input: 'Nhu cầu chuyển đổi số HR của CEO/Chủ doanh nghiệp khách hàng.', process: 'Tiếp đón CEO khách hàng tại bàn họp cấp cao, thống nhất phương án và ký kết.', output: 'Đóng dấu mộc xanh "ĐÃ KÝ KẾT & KÍCH HOẠT" và triển khai hệ thống.', tools: ['Executive Boardroom', 'Digital Contract Sign', 'VIP Partnership'] }
        ];

        /**
         * ============================================================================
         * 3. 10 NHÂN VẬT 3D (5 NAM • 5 NỮ) KÈM DỮ LIỆU CHẤM CÔNG & BẢNG LƯƠNG THỰC TẾ
         * ============================================================================
         */
        const STAFF_PROFILES = [
            // --- 5 NHÂN VẬT NỮ (Tóc dài/buộc đuôi ngựa có nơ, má hồng, áo chiết eo, chân váy công sở, giày cao gót) ---
            {
                id: 'lan', code: 'NV01', name: 'Lễ tân Lan', gender: 'Nữ', hairStyle: 'ponytail',
                role: 'Lễ tân & Tiếp đón VIP', floor: 1, roomId: 'p101',
                avatar: 'LN', shirtColor: 0x0d9488, skirtColor: 0x1e293b, hairColor: 0x1c1917, ribbonColor: 0xfbbf24,
                homePos: { x: -8.0, z: -1.25 }, homeRot: 0,
                defaultAction: 'Trực sảnh lễ tân VIP P101',
                daysWorked: 22.0, standardDays: 22, otHours: 4, baseSalary: 14500000, allowance: 1800000,
                attendanceStatus: 'Đủ công hôm nay (07:54)', attendanceIssue: false,
                actions: [
                    { id: 'greet_vip', label: '1. Ra sảnh chào đón & cấp thẻ VIP (P101)', desc: 'Bước ra sảnh Tầng 1 chào đón khách doanh nghiệp & cấp thẻ VIP phát sáng' },
                    { id: 'leave_audit', label: '2. Lên T2 hỗ trợ đơn nghỉ phép (P203)', desc: 'Đi thang máy lên P203 kiểm tra quỹ phép năm & đơn giải trình' }
                ]
            },
            {
                id: 'thuha', code: 'NV02', name: 'Thu Hà', gender: 'Nữ', hairStyle: 'long',
                role: 'Chuyên viên Chính sách & RAG', floor: 1, roomId: 'p103',
                avatar: 'TH', shirtColor: 0xec4899, skirtColor: 0x1e293b, hairColor: 0x291d18, ribbonColor: 0xf43f5e,
                homePos: { x: 8.0, z: 0.4 }, homeRot: Math.PI,
                defaultAction: 'Hỗ trợ tra cứu Kiosk HR P103',
                daysWorked: 21.5, standardDays: 22, otHours: 6, baseSalary: 16500000, allowance: 2000000,
                attendanceStatus: 'Thiếu log FaceID chiều qua', attendanceIssue: true,
                actions: [
                    { id: 'scan_law_rag', label: '1. Lên T3 cập nhật Luật BHXH vào RAG (P301)', desc: 'Kích hoạt trụ pha lê Vector DB P301 trích xuất điều khoản luật' },
                    { id: 'daily_faceid_kiosk', label: '2. Kiểm tra trạm Kiosk tự phục vụ P103', desc: 'Tra cứu bảng công & giải đáp chính sách trên Kiosk P103' }
                ]
            },
            {
                id: 'minhanh', code: 'NV03', name: 'Minh Anh', gender: 'Nữ', hairStyle: 'ponytail',
                role: 'Trưởng nhóm C&B & Ca OT', floor: 4, roomId: 'p401',
                avatar: 'MA', shirtColor: 0x059669, skirtColor: 0x0f172a, hairColor: 0x1c1917, ribbonColor: 0x34d399,
                homePos: { x: -8.0, z: 0.35 }, homeRot: Math.PI,
                defaultAction: 'Chạy động cơ tính lương P401',
                daysWorked: 22.0, standardDays: 22, otHours: 12, baseSalary: 22000000, allowance: 3000000,
                attendanceStatus: 'Đủ công hôm nay (07:56)', attendanceIssue: false,
                actions: [
                    { id: 'run_payroll', label: '1. Ngồi gõ phím chạy bảng lương tự động (P401)', desc: 'Chạy Batch Payroll Engine kèm hạt dữ liệu bay lên từ màn hình' },
                    { id: 'ride_t2_ot', label: '2. Xuống T2 đối soát ca kíp & tăng ca OT (P202)', desc: 'Gọi thang máy kính xuống Tầng 2 kiểm tra log tăng ca OT 200%' }
                ]
            },
            {
                id: 'ngocmai', code: 'NV04', name: 'Ngọc Mai', gender: 'Nữ', hairStyle: 'long',
                role: 'Kiểm toán Lương & BHXH', floor: 4, roomId: 'p403',
                avatar: 'NM', shirtColor: 0x8b5cf6, skirtColor: 0x1e293b, hairColor: 0x3b2316, ribbonColor: 0xc084fc,
                homePos: { x: 8.0, z: 0.35 }, homeRot: Math.PI,
                defaultAction: 'Kiểm toán & xuất phiếu lương P403',
                daysWorked: 21.5, standardDays: 22, otHours: 8, baseSalary: 19500000, allowance: 2500000,
                attendanceStatus: 'Lỗi nhận diện FaceID sáng nay', attendanceIssue: true,
                actions: [
                    { id: 'audit_p403', label: '1. Đóng dấu mộc xanh xuất phiếu lương (P403)', desc: 'Kiểm toán bảng lương & đóng dấu phê duyệt e-Payslip' },
                    { id: 'run_payroll', label: '2. Sang P402 đối chiếu Thuế TNCN & BHXH 10.5%', desc: 'Kiểm tra giảm trừ gia cảnh & mức đóng bảo hiểm xã hội' }
                ]
            },
            {
                id: 'khanhlinh', code: 'NV05', name: 'Khánh Linh', gender: 'Nữ', hairStyle: 'ponytail',
                role: 'Chuyên gia Phân tích HR BI', floor: 5, roomId: 'p502',
                avatar: 'KL', shirtColor: 0xe11d48, skirtColor: 0x0f172a, hairColor: 0x1c1917, ribbonColor: 0xfda4af,
                homePos: { x: -1.8, z: 0.8 }, homeRot: Math.PI,
                defaultAction: 'Phân tích biểu đồ HR BI 3D P502',
                daysWorked: 22.0, standardDays: 22, otHours: 10, baseSalary: 23000000, allowance: 3200000,
                attendanceStatus: 'Đủ công hôm nay (07:52)', attendanceIssue: false,
                actions: [
                    { id: 'check_bi_p502', label: '1. Trình chiếu báo cáo quỹ lương & KPI tại P502', desc: 'Phân tích biểu đồ cột 3D HR BI & dự báo ngân sách nhân sự' }
                ]
            },

            // --- 5 NHÂN VẬT NAM (Tóc ngắn nam tính, vai rộng, áo vest/sơ mi có cà vạt, quần âu ống đứng, giày tây) ---
            {
                id: 'duchuy', code: 'NV06', name: 'Đức Huy', gender: 'Nam', hairStyle: 'short',
                role: 'Chuyên viên Chấm công & OT', floor: 1, roomId: 'p102',
                avatar: 'ĐH', shirtColor: 0x0284c7, pantsColor: 0x0f172a, tieColor: 0xf59e0b,
                homePos: { x: 1.5, z: -0.9 }, homeRot: Math.PI,
                defaultAction: 'Giám sát cổng FaceID P102',
                daysWorked: 21.0, standardDays: 22, otHours: 12, baseSalary: 18000000, allowance: 2200000,
                attendanceStatus: 'Chưa chấm công bổ sung ca sáng', attendanceIssue: true,
                actions: [
                    { id: 'daily_faceid_kiosk', label: '1. Quét kiểm tra cổng FaceID AI tại P102', desc: 'Quét tia laser xanh tại P102 & kiểm tra thanh chắn 90°' },
                    { id: 'report_faceid_err', label: '2. Mô phỏng cảnh báo lỗi đồng bộ ca sáng', desc: 'Kích hoạt cảnh báo đỏ mất đồng bộ FaceID gửi lên IT Tầng 2' }
                ]
            },
            {
                id: 'tuananh', code: 'NV07', name: 'Tuấn Anh', gender: 'Nam', hairStyle: 'short',
                role: 'Dev Tích hợp Hệ thống & GPS', floor: 2, roomId: 'p201',
                avatar: 'TA', shirtColor: 0x2563eb, pantsColor: 0x1e293b, tieColor: 0x38bdf8,
                homePos: { x: -7.2, z: 0.35 }, homeRot: Math.PI,
                defaultAction: 'Đồng bộ log vân tay/GPS P201',
                daysWorked: 22.0, standardDays: 22, otHours: 14, baseSalary: 24000000, allowance: 3000000,
                attendanceStatus: 'Đủ công hôm nay (07:50)', attendanceIssue: false,
                actions: [
                    { id: 'audit_gps', label: '1. Gõ phím kiểm tra log vân tay & GPS (P201)', desc: 'Đối soát hàng đợi log chấm công tại cụm Server P201' },
                    { id: 'ride_t5_api', label: '2. Lên T5 đồng bộ Webhook ngân hàng & ERP (P501)', desc: 'Lên Tầng 5 phối hợp kiểm tra kết nối API thời gian thực' }
                ]
            },
            {
                id: 'hoangnam', code: 'NV08', name: 'Hoàng Nam', gender: 'Nam', hairStyle: 'short',
                role: 'Kỹ sư Trưởng AI Orchestrator', floor: 3, roomId: 'p302',
                avatar: 'HN', shirtColor: 0x7c3aed, pantsColor: 0x0f172a, tieColor: 0xc4b5fd,
                homePos: { x: 1.7, z: 0.25 }, homeRot: Math.PI,
                defaultAction: 'Điều phối lõi AI Hologram P302',
                daysWorked: 22.0, standardDays: 22, otHours: 16, baseSalary: 28000000, allowance: 4000000,
                attendanceStatus: 'Đủ công hôm nay (07:48)', attendanceIssue: false,
                actions: [
                    { id: 'tune_hologram', label: '1. Trình diễn lõi AI Hologram P302 (0.8s)', desc: 'Tăng tốc quả cầu Hologram & truyền dữ liệu qua trục cáp quang' },
                    { id: 'llm_p303', label: '2. Sang P303 cân bằng tải GPU Inference', desc: 'Ngồi máy trạm P303 tối ưu mô hình LLM tiếng Việt' }
                ]
            },
            {
                id: 'quocbao', code: 'NV09', name: 'Quốc Bảo', gender: 'Nam', hairStyle: 'short',
                role: 'Quản trị Bảo mật & Server', floor: 5, roomId: 'p501',
                avatar: 'QB', shirtColor: 0x334155, pantsColor: 0x0f172a, tieColor: 0xfbbf24,
                homePos: { x: -6.6, z: 0.35 }, homeRot: Math.PI,
                defaultAction: 'Vận hành khiên AES-256 P501',
                daysWorked: 22.0, standardDays: 22, otHours: 10, baseSalary: 25500000, allowance: 3500000,
                attendanceStatus: 'Đủ công hôm nay (07:55)', attendanceIssue: false,
                actions: [
                    { id: 'ride_t5_api', label: '1. Kích hoạt khiên Zero-Trust & AES-256 (P501)', desc: 'Mã hóa dữ liệu bảng lương & giám sát an ninh mạng 24/7' }
                ]
            },
            {
                id: 'minh', code: 'NV10', name: 'CEO Minh', gender: 'Nam', hairStyle: 'short',
                role: 'Giám Đốc Điều Hành (CEO)', floor: 5, roomId: 'p503',
                avatar: 'GM', shirtColor: 0x18181b, pantsColor: 0x090d16, tieColor: 0xd97706,
                homePos: { x: 8.0, z: -0.6 }, homeRot: 0,
                defaultAction: 'Điều hành & Tiếp khách VIP P503',
                daysWorked: 22.0, standardDays: 22, otHours: 0, baseSalary: 45000000, allowance: 8000000,
                attendanceStatus: 'Đủ công hôm nay (07:45)', attendanceIssue: false,
                actions: [
                    { id: 'sign_vip_p503', label: '1. Ký kết hợp đồng & đóng dấu kích hoạt (P503)', desc: 'Ký duyệt giải pháp AI HR Hub tại phòng họp điều hành P503' }
                ]
            }
        ];

        // Hàm tính toán lương tự động dựa trên ngày công thực tế, giờ OT, BHXH 10.5% & Thuế TNCN
        function calculateStaffPayroll(p) {
            const hourlyRate = p.baseSalary / (p.standardDays * 8);
            const proratedBase = Math.round((p.baseSalary / p.standardDays) * p.daysWorked);
            const otPay = Math.round(hourlyRate * 2.0 * p.otHours); // Trung bình hệ số OT 200%
            const gross = proratedBase + p.allowance + otPay;
            const bhxh = Math.round(p.baseSalary * 0.105);
            const taxable = Math.max(0, gross - bhxh - 11000000);
            const tax = Math.round(taxable * 0.08);
            const deductions = bhxh + tax;
            const net = Math.max(0, gross - deductions);
            return {
                proratedBase,
                allowanceAndOt: p.allowance + otPay,
                deductions,
                net
            };
        }

        function formatVND(num) {
            return num.toLocaleString('vi-VN') + 'đ';
        }

        const VIP_GUEST_PROFILES = [
            {
                id: 'vip_quan',
                name: 'Ông Trần Minh Quân',
                title: 'CEO Công ty Logistics (350 NV)',
                badgeLabel: 'CEO Trần Minh Quân (VIP)',
                need: 'Chấm công FaceID đa kho bãi & Tính lương OT 350 NV tự động',
                solution: 'Triển khai Cổng FaceID AI P102 đồng bộ GPS P201 + Động cơ tính lương OT tự động P401',
                result: 'Giảm 92% thời gian chốt công cuối tháng, tính lương & OT 350 nhân sự chính xác 100% trong 3 phút.'
            },
            {
                id: 'vip_ha',
                name: 'Bà Lê Thanh Hà',
                title: 'Giám đốc Chuỗi Bán Lẻ (600 NV)',
                badgeLabel: 'GĐ Lê Thanh Hà (VIP)',
                need: 'AI giải đáp chính sách ca kíp, phép năm & BHXH 24/7 cho 600 NV',
                solution: 'Kết nối Trạm Kiosk P103 + Lõi AI Orchestrator P302 & Kho tri thức Luật RAG P301',
                result: 'AI tự động giải đáp 95% câu hỏi nhân sự trong 0.8 giây, giảm tải hoàn toàn cho bộ phận HR.'
            },
            {
                id: 'vip_bao',
                name: 'Ông Phạm Quốc Bảo',
                title: 'Chủ Doanh Nghiệp Sản Xuất (480 NV)',
                badgeLabel: 'Chủ DN Phạm Quốc Bảo (VIP)',
                need: 'Tự động hóa tính lương ca đêm, Thuế TNCN & BHXH 10.5%',
                solution: 'Kích hoạt Động cơ C&B P401-P402 + Hạ tầng Cloud bảo mật AES-256 P501',
                result: 'Tự động hóa 100% bảng lương 3 ca, khấu trừ BHXH/Thuế chuẩn xác và bảo mật tuyệt đối AES-256.'
            }
        ];

        const INCIDENTS_DATA = [
            {
                id: 'inc1',
                title: 'Sự cố 1: Mất đồng bộ dữ liệu chấm công FaceID ca sáng',
                badge: 'P102 → P201 → P501 → P102',
                desc: 'Đức Huy báo lỗi tại P102 → Tuấn Anh kiểm tra log P201 → Quốc Bảo cấu hình Cloud API P501 → Quay về P102 quét laser xanh thành công.',
                steps: [
                    { text: 'Đức Huy quét FaceID tại P102 → Bật cảnh báo đỏ mất đồng bộ ca sáng', staffId: 'duchuy', run: (done) => executeIncidentAction('duchuy', 'inc1_step1', done) },
                    { text: 'Tuấn Anh kiểm tra hàng đợi log tại P201 & bắn tín hiệu lên T5 (P501)', staffId: 'tuananh', run: (done) => executeIncidentAction('tuananh', 'inc1_step2', done) },
                    { text: 'Quốc Bảo cấu hình lại API đồng bộ thời gian thực & khiên AES-256 tại P501', staffId: 'quocbao', run: (done) => executeIncidentAction('quocbao', 'inc1_step3', done) },
                    { text: 'Đức Huy quay lại cổng P102 quét laser xanh thành công & mở thanh chắn 90°', staffId: 'duchuy', run: (done) => executeIncidentAction('duchuy', 'inc1_step4', done) }
                ]
            },
            {
                id: 'inc2',
                title: 'Sự cố 2: Khiếu nại tính thiếu lương tăng ca OT 200%',
                badge: 'P103 → P403 → P202 → P401',
                desc: 'Thu Hà tra cứu P103 → Ngọc Mai mở hồ sơ P403 → Minh Anh đối soát OT tại P202 → Chạy lại bảng lương P401 & đóng dấu xanh phê duyệt.',
                steps: [
                    { text: 'Thu Hà chạm Kiosk P103 kiểm tra phiếu khiếu nại thiếu giờ OT 200%', staffId: 'thuha', run: (done) => executeIncidentAction('thuha', 'inc2_step1', done) },
                    { text: 'Ngọc Mai mở hồ sơ kiểm toán lương tại P403 & gửi yêu cầu đối soát xuống T2', staffId: 'ngocmai', run: (done) => executeIncidentAction('ngocmai', 'inc2_step2', done) },
                    { text: 'Minh Anh đi thang máy xuống T2 phòng P202 đối soát log tăng ca OT 200%', staffId: 'minhanh', run: (done) => executeIncidentAction('minhanh', 'inc2_step3', done) },
                    { text: 'Minh Anh lên P401 chạy lại bảng lương & đóng dấu xanh bù lương OT', staffId: 'minhanh', run: (done) => executeIncidentAction('minhanh', 'inc2_step4', done) }
                ]
            },
            {
                id: 'inc3',
                title: 'Sự cố 3: Cập nhật chính sách BHXH mới vào kho tri thức RAG',
                badge: 'P301 → P302 → P402 → P103',
                desc: 'Thu Hà nạp văn bản BHXH mới vào P301 → Hoàng Nam lập chỉ mục AI P302 → Ngọc Mai đồng bộ P402 → Hiển thị lên Kiosk P103.',
                steps: [
                    { text: 'Thu Hà lên T3 nạp văn bản quy định BHXH mới vào trụ pha lê RAG P301', staffId: 'thuha', run: (done) => executeIncidentAction('thuha', 'inc3_step1', done) },
                    { text: 'Hoàng Nam kích hoạt lõi AI Orchestrator P302 đồng bộ chỉ mục ngữ nghĩa 0.8s', staffId: 'hoangnam', run: (done) => executeIncidentAction('hoangnam', 'inc3_step2', done) },
                    { text: 'Ngọc Mai cập nhật mức trích BHXH 10.5% tại phòng Thuế & BHXH P402', staffId: 'ngocmai', run: (done) => executeIncidentAction('ngocmai', 'inc3_step3', done) },
                    { text: 'Đức Huy kiểm tra trích dẫn Luật BHXH mới trên Kiosk P103 (T1)', staffId: 'duchuy', run: (done) => executeIncidentAction('duchuy', 'inc3_step4', done) }
                ]
            },
            {
                id: 'inc4',
                title: 'Sự cố 4: Cảnh báo bảo mật & quá tải truy vấn bảng lương',
                badge: 'P302 → P501 → P502 → P503',
                desc: 'Lưu lượng truy vấn tăng đột biến tại P302 → Quốc Bảo kích hoạt khiên AES-256 P501 → Khánh Linh kiểm tra BI P502 → CEO Minh xác nhận P503.',
                steps: [
                    { text: 'Hoàng Nam phát hiện cảnh báo lưu lượng cao trên quả cầu Hologram P302', staffId: 'hoangnam', run: (done) => executeIncidentAction('hoangnam', 'inc4_step1', done) },
                    { text: 'Quốc Bảo kích hoạt khiên Zero-Trust, khóa AES-256 & Cloud Auto-Scale P501', staffId: 'quocbao', run: (done) => executeIncidentAction('quocbao', 'inc4_step3', done) },
                    { text: 'Khánh Linh kiểm tra chỉ số an toàn dữ liệu trên biểu đồ HR BI 3D tại P502', staffId: 'khanhlinh', run: (done) => executeIncidentAction('khanhlinh', 'inc4_step2', done) },
                    { text: 'CEO Minh xác nhận hệ thống vận hành ổn định 99.99% tại phòng điều hành P503', staffId: 'minh', run: (done) => executeIncidentAction('minh', 'inc4_step4', done) }
                ]
            }
        ];

        /**
         * ============================================================================
         * 4. KHỞI TẠO THREE.JS • KHUNG CẢNH PHỐ VIỆT NAM DỊU MẮT & TRÀ ĐÁ VỈA HÈ
         * ============================================================================
         */
        let scene, camera, renderer, controls;
        let buildingGroup, skyDome, sunDisc;
        const cloudsList = [];
        const vehiclesList = [];
        const pedestriansList = [];
        const streetLampBulbs = [];
        const neighborhoodWindowMats = [];
        const teaStallActors = [];

        const floorGroups = {};
        const floorShellGroups = {};
        const roomContainers = {};
        const roomMeshes = {};
        const animatedObjects = [];
        const interactiveDevices = {};
        const labelElements = {};
        const staffControllers = {};
        const vfxParticles = [];

        let vipCarGroup = null;
        let vipGuestCtrl = null;

        let isNightMode = false;
        let isExploded = false;
        let autoFollowCam = true;
        let showStaffBubbles = true;
        let activeFloorFilter = 'all';

        let selectedRoomId = null;
        let isSingleRoomDiorama = false;
        let currentRoomAngle = 'overview';
        let selectedStaffId = null;

        let simulationMode = 'AMBIENT'; // AMBIENT | INCIDENT | VIP_FLOW | CHECKOUT_FLOW | RECHECKIN_FLOW
        let activeIncident = null;
        let activeActorStaffId = null;
        let vipWorkflowState = null;
        let checkoutState = null;
        let autoTourState = null;

        const ROOM_W = 8.0;
        const BUILDING_W = 24.0;
        const BUILDING_D = 5.5;
        const FLOOR_H = 4.0;
        const SLAB_THICK = 0.24;
        const WALL_H = 3.55;
        const WALL_THICK = 0.16;

        const BAY_CENTER_X = { 0: -8.0, 1: 0.0, 2: 8.0 };
        const FIBER_COLUMN_X = -13.2;
        const SHAFT_CENTER_X = 13.6;

        const defaultCamPos = new THREE.Vector3(-1.5, 17.5, 44.5);
        const defaultTarget = new THREE.Vector3(-1.0, 8.8, 2.5);
        let camAnimActive = false;
        let targetCamPos = defaultCamPos.clone();
        let targetLookAt = defaultTarget.clone();

        const raycaster = new THREE.Raycaster();
        const mouse = new THREE.Vector2();
        let pointerDownPos = { x: 0, y: 0 };

        function addArchitecturalEdges(mesh, colorHex = 0x44403c, opacity = 0.35) {
            const edges = new THREE.EdgesGeometry(mesh.geometry);
            const lineMat = new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity });
            mesh.add(new THREE.LineSegments(edges, lineMat));
        }

        function matGlow(hex, intensity = 0.5) {
            return new THREE.MeshStandardMaterial({
                color: hex,
                emissive: hex,
                emissiveIntensity: intensity,
                roughness: 0.28
            });
        }

        function createSkyTexture(night = false) {
            const canvas = document.createElement('canvas');
            canvas.width = 512;
            canvas.height = 512;
            const ctx = canvas.getContext('2d');
            const grad = ctx.createLinearGradient(0, 0, 0, 512);
            if (night) {
                grad.addColorStop(0.0, '#090d16');
                grad.addColorStop(0.45, '#131c31');
                grad.addColorStop(0.76, '#1e293b');
                grad.addColorStop(1.0, '#292524');
            } else {
                grad.addColorStop(0.0, '#74b2d8');
                grad.addColorStop(0.44, '#a8cfe4');
                grad.addColorStop(0.74, '#ebd8be');
                grad.addColorStop(1.0, '#f5dfc0');
            }
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, 512, 512);
            const tex = new THREE.CanvasTexture(canvas);
            tex.encoding = THREE.sRGBEncoding;
            return tex;
        }

        function createSignTexture(text, bg = '#1c1917', fg = '#fbbf24', border = '#f59e0b', subtext = '') {
            const c = document.createElement('canvas');
            c.width = 512; c.height = 140;
            const ctx = c.getContext('2d');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 512, 140);
            ctx.strokeStyle = border;
            ctx.lineWidth = 7;
            ctx.strokeRect(4, 4, 504, 132);
            ctx.fillStyle = fg;
            ctx.font = subtext ? '900 28px Be Vietnam Pro, sans-serif' : '900 27px Be Vietnam Pro, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(text, 256, subtext ? 62 : 80);
            if (subtext) {
                ctx.fillStyle = '#fef3c7';
                ctx.font = '700 18px Be Vietnam Pro, sans-serif';
                ctx.fillText(subtext, 256, 104);
            }
            const tex = new THREE.CanvasTexture(c);
            tex.encoding = THREE.sRGBEncoding;
            return tex;
        }

        function initThree() {
            const container = document.getElementById('canvas-container');
            scene = new THREE.Scene();
            scene.background = new THREE.Color(0xe8dcc8);
            scene.fog = new THREE.FogExp2(0xe8dcc8, 0.0032);

            camera = new THREE.PerspectiveCamera(36, window.innerWidth / window.innerHeight, 0.1, 350);
            camera.position.copy(defaultCamPos);

            renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            renderer.setClearColor(0xe8dcc8, 1);
            renderer.shadowMap.enabled = true;
            renderer.shadowMap.type = THREE.PCFSoftShadowMap;
            renderer.outputEncoding = THREE.sRGBEncoding;
            renderer.toneMapping = THREE.ACESFilmicToneMapping;
            renderer.toneMappingExposure = 0.84;
            container.appendChild(renderer.domElement);

            controls = new THREE.OrbitControls(camera, renderer.domElement);
            controls.target.copy(defaultTarget);
            controls.enableDamping = true;
            controls.dampingFactor = 0.06;
            controls.maxPolarAngle = Math.PI / 2 - 0.015;
            controls.minDistance = 4.0;
            controls.maxDistance = 105;
            controls.update();

            controls.addEventListener('start', () => { camAnimActive = false; });

            setupLighting();
            setupSkyAndVietnameseStreet();
            buildVietnameseNeighborhood();
            buildTraDaSidewalkStall();
            buildBuilding5Floors();
            buildLeftFiberOpticColumn();
            buildRightGlassElevator();
            createArticulatedStaff();
            createTeaStallLifeAndBreakWorkers();
            createVipCarAndGuestActor();
            createFloatingLabels();
            populateLeftPanels();
            renderPayrollTable();

            window.addEventListener('resize', onWindowResize);
            renderer.domElement.addEventListener('pointerdown', onPointerDown);
            renderer.domElement.addEventListener('pointerup', onPointerUp);
        }

        let hemiLight, dirLight;
        function setupLighting() {
            hemiLight = new THREE.HemisphereLight(0xd6ebfa, 0x8c6b4f, 0.68);
            hemiLight.position.set(0, 50, 0);
            scene.add(hemiLight);

            const ambientLight = new THREE.AmbientLight(0xfff5e4, 0.36);
            scene.add(ambientLight);

            dirLight = new THREE.DirectionalLight(0xfff0d4, 0.92);
            dirLight.position.set(28, 52, 38);
            dirLight.castShadow = true;
            dirLight.shadow.mapSize.width = 2048;
            dirLight.shadow.mapSize.height = 2048;
            dirLight.shadow.camera.near = 5;
            dirLight.shadow.camera.far = 150;
            const d = 42;
            dirLight.shadow.camera.left = -d;
            dirLight.shadow.camera.right = d;
            dirLight.shadow.camera.top = d;
            dirLight.shadow.camera.bottom = -d;
            dirLight.shadow.bias = -0.0005;
            scene.add(dirLight);
        }

        let groundPlane, plazaBase;
        function setupSkyAndVietnameseStreet() {
            const skyGeo = new THREE.SphereGeometry(180, 32, 20);
            const skyMat = new THREE.MeshBasicMaterial({ map: createSkyTexture(false), side: THREE.BackSide, depthWrite: false, fog: false });
            skyDome = new THREE.Mesh(skyGeo, skyMat);
            scene.add(skyDome);

            sunDisc = new THREE.Mesh(
                new THREE.CircleGeometry(5.8, 24),
                new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.78, fog: false })
            );
            sunDisc.position.set(-54, 54, -100);
            sunDisc.lookAt(0, 10, 0);
            scene.add(sunDisc);

            const cloudMat = new THREE.MeshStandardMaterial({ color: 0xfaf3e8, roughness: 0.92, transparent: true, opacity: 0.85 });
            [
                { x: -46, y: 31, z: -26, s: 1.15, sp: 0.42 },
                { x: -14, y: 35, z: -36, s: 1.35, sp: 0.35 },
                { x: 24, y: 32, z: -28, s: 1.05, sp: 0.48 },
                { x: 52, y: 34, z: -22, s: 1.2, sp: 0.38 }
            ].forEach(cc => {
                const cloud = new THREE.Group();
                [
                    { x: 0, y: 0, z: 0, r: 1.8 },
                    { x: -1.6, y: -0.3, z: 0.3, r: 1.3 },
                    { x: 1.7, y: -0.2, z: -0.2, r: 1.4 },
                    { x: 0.6, y: 0.5, z: 0.4, r: 1.2 }
                ].forEach(p => {
                    const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(p.r, 1), cloudMat);
                    puff.position.set(p.x, p.y, p.z);
                    puff.scale.set(1.3, 0.72, 0.95);
                    cloud.add(puff);
                });
                cloud.position.set(cc.x, cc.y, cc.z);
                cloud.scale.setScalar(cc.s);
                cloud.userData = { speed: cc.sp };
                scene.add(cloud);
                cloudsList.push(cloud);
            });

            groundPlane = new THREE.Mesh(
                new THREE.PlaneGeometry(360, 360),
                new THREE.MeshStandardMaterial({ color: 0xc9b99f, roughness: 0.92 })
            );
            groundPlane.rotation.x = -Math.PI / 2;
            groundPlane.position.y = -0.46;
            groundPlane.receiveShadow = true;
            scene.add(groundPlane);

            const brickTexNorth = createVietnameseSidewalkTexture();
            const sidewalkNorth = new THREE.Mesh(
                new THREE.BoxGeometry(160, 0.14, 19.5),
                new THREE.MeshStandardMaterial({ map: brickTexNorth, roughness: 0.85 })
            );
            sidewalkNorth.position.set(0, -0.39, 1.0);
            sidewalkNorth.receiveShadow = true;
            scene.add(sidewalkNorth);

            const brickTexSouth = createVietnameseSidewalkTexture();
            const sidewalkSouth = new THREE.Mesh(
                new THREE.BoxGeometry(160, 0.14, 18.0),
                new THREE.MeshStandardMaterial({ map: brickTexSouth, roughness: 0.85 })
            );
            sidewalkSouth.position.set(0, -0.39, 26.8);
            sidewalkSouth.receiveShadow = true;
            scene.add(sidewalkSouth);

            plazaBase = new THREE.Mesh(
                new THREE.BoxGeometry(BUILDING_W + 9.2, 0.28, BUILDING_D + 5.8),
                new THREE.MeshStandardMaterial({ color: 0x292524, roughness: 0.65 })
            );
            plazaBase.position.set(0, -0.32, 0.6);
            plazaBase.receiveShadow = true;
            addArchitecturalEdges(plazaBase, 0x0d9488, 0.45);
            scene.add(plazaBase);

            const courtyardTop = new THREE.Mesh(
                new THREE.BoxGeometry(BUILDING_W + 8.6, 0.06, BUILDING_D + 5.2),
                new THREE.MeshStandardMaterial({ color: 0xe5ddd0, roughness: 0.72 })
            );
            courtyardTop.position.set(0, -0.17, 0.6);
            courtyardTop.receiveShadow = true;
            scene.add(courtyardTop);

            const vipCarpet = new THREE.Mesh(
                new THREE.BoxGeometry(2.4, 0.04, 6.2),
                new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.5 })
            );
            vipCarpet.position.set(-8.0, -0.135, 6.4);
            addArchitecturalEdges(vipCarpet, 0xfbbf24, 0.75);
            scene.add(vipCarpet);

            [[-10.2, 4.2], [-5.8, 4.2], [5.8, 4.2], [10.2, 4.2]].forEach(([bx, bz]) => {
                const pot = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.45, 0.35, 0.55, 12),
                    new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.7 })
                );
                pot.position.set(bx, 0.12, bz);
                const bush = new THREE.Mesh(
                    new THREE.DodecahedronGeometry(0.65, 1),
                    new THREE.MeshStandardMaterial({ color: 0xdb2777, roughness: 0.75 })
                );
                bush.position.set(bx, 0.72, bz);
                const leaf = new THREE.Mesh(
                    new THREE.DodecahedronGeometry(0.5, 0),
                    new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.8 })
                );
                leaf.position.set(bx + 0.15, 0.58, bz - 0.1);
                scene.add(pot, bush, leaf);
            });

            const roadZ = 14.3;
            const roadMesh = new THREE.Mesh(
                new THREE.PlaneGeometry(175, 7.0),
                new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.88 })
            );
            roadMesh.rotation.x = -Math.PI / 2;
            roadMesh.position.set(0, -0.43, roadZ);
            roadMesh.receiveShadow = true;
            scene.add(roadMesh);

            const curbYellow = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.65 });
            const curbBlack = new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.7 });
            for (let cx = -76; cx <= 76; cx += 2.0) {
                const mat = (Math.abs(Math.round(cx / 2)) % 2 === 0) ? curbYellow : curbBlack;
                [10.75, 17.85].forEach(cz => {
                    const seg = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.16, 0.36), mat);
                    seg.position.set(cx, -0.37, cz);
                    scene.add(seg);
                });
            }

            const dashMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
            for (let dx = -78; dx <= 78; dx += 5.5) {
                const dash = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.16), dashMat);
                dash.rotation.x = -Math.PI / 2;
                dash.position.set(dx, -0.42, roadZ);
                scene.add(dash);
            }
            [-26, 23].forEach(cx => {
                for (let cz = 11.4; cz <= 17.1; cz += 0.9) {
                    const stripe = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 0.45), dashMat);
                    stripe.rotation.x = -Math.PI / 2;
                    stripe.position.set(cx, -0.42, cz);
                    scene.add(stripe);
                }
            });

            const vipBay = new THREE.Mesh(
                new THREE.BoxGeometry(6.8, 0.04, 2.3),
                new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.45 })
            );
            vipBay.position.set(-8.0, -0.41, 11.9);
            addArchitecturalEdges(vipBay, 0xfef08a, 0.9);
            scene.add(vipBay);

            const vipBayInner = new THREE.Mesh(
                new THREE.PlaneGeometry(6.2, 1.8),
                new THREE.MeshBasicMaterial({ map: createSignTexture('★ LÀN ĐÓN KHÁCH VIP • AI HR HUB', '#1c1917', '#fbbf24', '#fbbf24') })
            );
            vipBayInner.rotation.x = -Math.PI / 2;
            vipBayInner.position.set(-8.0, -0.385, 11.9);
            scene.add(vipBayInner);

            buildVietnameseStreetTreesAndLamps();
            buildVietnameseVehicles();
        }

        function buildVietnameseStreetTreesAndLamps() {
            const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.85 });
            const planterMat = new THREE.MeshStandardMaterial({ color: 0x57534e, roughness: 0.8 });
            const deepGreenMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.78 });
            const lushGreenMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.75 });
            const flamboyantRedMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.7 });
            const flamboyantOrangeMat = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.7 });

            function createTree(x, z, type = 'bang', scale = 1.0) {
                const tree = new THREE.Group();
                tree.position.set(x, -0.32, z);
                tree.scale.setScalar(scale);

                const curb = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.28, 1.5), planterMat);
                curb.position.y = 0.14;
                const soil = new THREE.Mesh(
                    new THREE.BoxGeometry(1.3, 0.3, 1.3),
                    new THREE.MeshStandardMaterial({ color: 0x3f2e21, roughness: 0.95 })
                );
                soil.position.y = 0.15;
                tree.add(curb, soil);

                const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.26, 2.5, 10), trunkMat);
                trunk.position.y = 1.35;
                trunk.castShadow = true;
                tree.add(trunk);

                if (type === 'phuong') {
                    const canopy1 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.65, 1), lushGreenMat);
                    canopy1.position.set(0, 3.1, 0);
                    canopy1.scale.set(1.45, 0.62, 1.35);
                    canopy1.castShadow = true;

                    const canopy2 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.25, 1), deepGreenMat);
                    canopy2.position.set(-0.9, 2.85, 0.4);
                    canopy2.scale.set(1.3, 0.58, 1.2);
                    tree.add(canopy1, canopy2);

                    [
                        [0.3, 3.55, 0.5, 0.62, flamboyantRedMat],
                        [-0.85, 3.35, 0.6, 0.55, flamboyantRedMat],
                        [1.1, 3.25, -0.3, 0.52, flamboyantOrangeMat],
                        [-0.2, 3.65, -0.6, 0.48, flamboyantRedMat],
                        [0.7, 3.15, 0.85, 0.45, flamboyantOrangeMat]
                    ].forEach(([fx, fy, fz, fr, fmat]) => {
                        const blossom = new THREE.Mesh(new THREE.DodecahedronGeometry(fr, 0), fmat);
                        blossom.position.set(fx, fy, fz);
                        blossom.scale.set(1.3, 0.6, 1.3);
                        tree.add(blossom);
                    });
                } else {
                    const lowLayer = new THREE.Mesh(new THREE.DodecahedronGeometry(1.55, 1), deepGreenMat);
                    lowLayer.position.set(0, 2.75, 0);
                    lowLayer.scale.set(1.35, 0.55, 1.35);
                    lowLayer.castShadow = true;

                    const topLayer = new THREE.Mesh(new THREE.DodecahedronGeometry(1.15, 1), lushGreenMat);
                    topLayer.position.set(0.15, 3.65, -0.1);
                    topLayer.scale.set(1.25, 0.65, 1.25);
                    topLayer.castShadow = true;

                    tree.add(lowLayer, topLayer);
                }

                scene.add(tree);
            }

            createTree(-16.2, 6.2, 'bang', 1.12);
            createTree(-29.5, 8.8, 'phuong', 1.18);
            createTree(-13.2, 9.2, 'bang', 0.92);
            createTree(13.8, 9.2, 'phuong', 1.05);
            createTree(28.5, 8.8, 'bang', 1.15);

            createTree(-24.0, 19.6, 'phuong', 1.1);
            createTree(-4.0, 19.6, 'bang', 1.05);
            createTree(16.0, 19.6, 'phuong', 1.1);

            const poleMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, roughness: 0.35 });
            [-24, -12.5, 0.5, 12.8, 25].forEach(lx => {
                const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 4.1, 10), poleMat);
                pole.position.set(lx, 1.65, 10.2);
                const arm = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 1.1), poleMat);
                arm.position.set(lx, 3.65, 10.7);
                const bulbMat = matGlow(0xfbbf24, 0.25);
                const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.07, 0.45), bulbMat);
                bulb.position.set(lx, 3.6, 11.15);
                scene.add(pole, arm, bulb);
                streetLampBulbs.push(bulbMat);
            });
        }

        function createVietnameseScooterMesh(colorHex) {
            const moto = new THREE.Group();
            const bodyMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.32, metalness: 0.35 });
            const darkMat = new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.6 });

            const frame = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.34, 0.38), bodyMat);
            frame.position.set(0, 0.42, 0);
            const seat = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.14, 0.36), darkMat);
            seat.position.set(-0.15, 0.64, 0);
            const handle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.42, 0.58), bodyMat);
            handle.position.set(0.42, 0.78, 0);

            const wheelGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.12, 14);
            wheelGeo.rotateX(Math.PI / 2);
            const wFront = new THREE.Mesh(wheelGeo, darkMat);
            wFront.position.set(0.44, 0.22, 0);
            const wBack = new THREE.Mesh(wheelGeo, darkMat);
            wBack.position.set(-0.44, 0.22, 0);

            const headLamp = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.1, 0.16), matGlow(0xfef08a, 0.7));
            headLamp.position.set(0.5, 0.82, 0);

            moto.add(frame, seat, handle, wFront, wBack, headLamp);
            return moto;
        }

        function createSimpleStreetCar(bodyColorHex, dir) {
            const car = new THREE.Group();
            const bodyMat = new THREE.MeshStandardMaterial({ color: bodyColorHex, roughness: 0.35, metalness: 0.3 });
            const cabinMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.2 });

            const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.45, 1.05), bodyMat);
            chassis.position.y = 0.32;
            addArchitecturalEdges(chassis, 0x0f172a, 0.35);

            const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.38, 0.92), cabinMat);
            cabin.position.set(-0.1, 0.72, 0);

            const headLight = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.1, 0.8), matGlow(0xfef08a, 0.65));
            headLight.position.set(1.08, 0.34, 0);

            car.add(chassis, cabin, headLight);
            if (dir < 0) car.rotation.y = Math.PI;
            return car;
        }

        function buildVietnameseVehicles() {
            [0xdc2626, 0xf8fafc, 0x0284c7, 0x1c1917, 0x0d9488].forEach((col, i) => {
                const parkedMoto = createVietnameseScooterMesh(col);
                parkedMoto.position.set(15.2 + i * 1.15, -0.32, 6.2);
                parkedMoto.rotation.y = Math.PI * 0.42;
                scene.add(parkedMoto);
            });

            const trafficConfigs = [
                { type: 'car', color: 0x94a3b8, z: 16.0, dir: 1, x: -42, speed: 5.0 },
                { type: 'moto', color: 0xdc2626, z: 16.8, dir: 1, x: -16, speed: 4.3 },
                { type: 'moto', color: 0x0ea5e9, z: 15.3, dir: 1, x: 22, speed: 4.6 },
                { type: 'car', color: 0xd97706, z: 12.8, dir: -1, x: 38, speed: 5.2 },
                { type: 'moto', color: 0x10b981, z: 13.5, dir: -1, x: 10, speed: 4.4 },
                { type: 'moto', color: 0xf59e0b, z: 12.2, dir: -1, x: -25, speed: 4.1 }
            ];
            trafficConfigs.forEach(tc => {
                const mesh = tc.type === 'car'
                    ? createSimpleStreetCar(tc.color, tc.dir)
                    : createVietnameseScooterMesh(tc.color);
                if (tc.type === 'moto' && tc.dir < 0) mesh.rotation.y = Math.PI;
                mesh.position.set(tc.x, -0.43, tc.z);
                mesh.userData = { dir: tc.dir, speed: tc.speed };
                scene.add(mesh);
                vehiclesList.push(mesh);
            });
        }

        /**
         * ============================================================================
         * 5. CÁC TÒA NHÀ LÂN CẬN ĐẶC TRƯNG VIỆT NAM
         * ============================================================================
         */
        function buildVietnameseNeighborhood() {
            const roofTileRed = new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.72 });
            const shutterGreen = new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.6 });

            function createVietnameseShopBuilding({ x, z, w, h, d, wallHex, trimHex, signMain, signSub, signBg, signFg, awningColor, cols = 3, floors = 3, hasBalcony = true }) {
                const bGroup = new THREE.Group();
                bGroup.position.set(x, -0.32, z);

                const wallMat = new THREE.MeshStandardMaterial({ color: wallHex, roughness: 0.74 });
                const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
                body.position.y = h / 2;
                body.castShadow = true;
                body.receiveShadow = true;
                addArchitecturalEdges(body, trimHex || 0x57534e, 0.35);
                bGroup.add(body);

                const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 0.35, 0.32, d + 0.35), roofTileRed);
                roof.position.y = h + 0.16;
                bGroup.add(roof);

                const winW = (w * 0.68) / cols;
                const winH = Math.min(1.15, (h * 0.5) / floors);
                for (let fl = 0; fl < floors; fl++) {
                    const wy = 2.6 + fl * ((h - 2.8) / floors);
                    for (let c = 0; c < cols; c++) {
                        const wx = -w * 0.34 + winW * (c + 0.5);
                        const winMat = new THREE.MeshStandardMaterial({
                            color: 0xfef3c7,
                            emissive: 0xfbbf24,
                            emissiveIntensity: 0.12,
                            roughness: 0.25
                        });
                        neighborhoodWindowMats.push(winMat);
                        const win = new THREE.Mesh(new THREE.PlaneGeometry(winW * 0.66, winH), winMat);
                        win.position.set(wx, wy, d / 2 + 0.02);
                        bGroup.add(win);

                        [-1, 1].forEach(side => {
                            const shutter = new THREE.Mesh(new THREE.BoxGeometry(winW * 0.16, winH, 0.06), shutterGreen);
                            shutter.position.set(wx + side * (winW * 0.42), wy, d / 2 + 0.03);
                            bGroup.add(shutter);
                        });
                    }

                    if (hasBalcony) {
                        const balc = new THREE.Mesh(
                            new THREE.BoxGeometry(w * 0.88, 0.12, 0.75),
                            new THREE.MeshStandardMaterial({ color: 0x44403c, roughness: 0.6 })
                        );
                        balc.position.set(0, wy - winH * 0.65, d / 2 + 0.36);
                        const rail = new THREE.Mesh(
                            new THREE.BoxGeometry(w * 0.88, 0.48, 0.05),
                            new THREE.MeshStandardMaterial({ color: 0x1c1917, metalness: 0.5 })
                        );
                        rail.position.set(0, wy - winH * 0.38, d / 2 + 0.7);
                        bGroup.add(balc, rail);
                    }
                }

                if (awningColor) {
                    const awning = new THREE.Mesh(
                        new THREE.BoxGeometry(w * 0.88, 0.24, 1.45),
                        new THREE.MeshStandardMaterial({ color: awningColor, roughness: 0.55 })
                    );
                    awning.position.set(0, 2.35, d / 2 + 0.72);
                    awning.rotation.x = 0.2;
                    addArchitecturalEdges(awning, 0xfef3c7, 0.45);
                    bGroup.add(awning);
                }

                if (signMain) {
                    const sign = new THREE.Mesh(
                        new THREE.BoxGeometry(w * 0.84, 0.82, 0.14),
                        new THREE.MeshStandardMaterial({
                            map: createSignTexture(signMain, signBg || '#1c1917', signFg || '#fbbf24', signFg || '#f59e0b', signSub || '')
                        })
                    );
                    sign.position.set(0, 3.05, d / 2 + 0.1);
                    bGroup.add(sign);
                }

                scene.add(bGroup);
            }

            createVietnameseShopBuilding({
                x: -23.5, z: -0.6, w: 9.2, h: 10.2, d: 6.2,
                wallHex: 0xeab308, trimHex: 0x713f12,
                signMain: 'CÀ PHÊ PHIN & BÁNH MÌ HÀ NỘI',
                signSub: 'Phin Truyền Thống • Cà Phê Trứng • Bánh Mì Nóng',
                signBg: '#451a03', signFg: '#fde047',
                awningColor: 0x15803d, cols: 3, floors: 2, hasBalcony: true
            });

            createVietnameseShopBuilding({
                x: -34.2, z: -1.4, w: 9.5, h: 13.5, d: 6.5,
                wallHex: 0xfb923c, trimHex: 0x7c2d12,
                signMain: 'NHÀ PHỐ & STUDIO SÁNG TẠO',
                signSub: 'Không Gian Làm Việc Chung Việt Nam',
                signBg: '#1e293b', signFg: '#fed7aa',
                awningColor: 0x0f766e, cols: 3, floors: 3, hasBalcony: true
            });

            createVietnameseShopBuilding({
                x: 24.0, z: -0.6, w: 9.2, h: 10.4, d: 6.2,
                wallHex: 0xfde68a, trimHex: 0x991b1b,
                signMain: 'WINMART+ & TẠP HÓA PHỐ',
                signSub: 'Thực Phẩm Sạch • Đồ Uống • Tiện Ích 24/7',
                signBg: '#b91c1c', signFg: '#fef08a',
                awningColor: 0xdc2626, cols: 3, floors: 2, hasBalcony: true
            });

            createVietnameseShopBuilding({
                x: 34.8, z: -1.4, w: 9.4, h: 13.2, d: 6.5,
                wallHex: 0x5eead4, trimHex: 0x115e59,
                signMain: 'NHÀ PHỐ VIỆT NAM • KHU ĐÔ THỊ',
                signSub: 'Tổ Hợp Dịch Vụ & Văn Phòng Đại Diện',
                signBg: '#134e4a', signFg: '#fef3c7',
                awningColor: 0xd97706, cols: 3, floors: 3, hasBalcony: true
            });

            createVietnameseShopBuilding({
                x: -23.0, z: 26.2, w: 11.0, h: 6.4, d: 5.5,
                wallHex: 0xfdba74, trimHex: 0x7c2d12,
                signMain: 'PHỞ BÒ GIA TRUYỀN & CƠM VĂN PHÒNG',
                signSub: 'Đặc Sản Phố Cổ • Phục Vụ Trưa Văn Phòng',
                signBg: '#7f1d1d', signFg: '#fde68a',
                awningColor: 0xb45309, cols: 4, floors: 1, hasBalcony: false
            });

            createVietnameseShopBuilding({
                x: 23.0, z: 26.2, w: 11.0, h: 6.6, d: 5.5,
                wallHex: 0x99f6e4, trimHex: 0x115e59,
                signMain: 'NGÂN HÀNG SỐ & BƯU CỤC PHỐ',
                signSub: 'Giao Dịch Nhanh • Chuyển Phát 24/7',
                signBg: '#0f766e', signFg: '#fef9c3',
                awningColor: 0x0284c7, cols: 4, floors: 1, hasBalcony: false
            });
        }

        /**
         * ============================================================================
         * 6. QUÁN TRÀ ĐÁ VỈA HÈ BÀ BA (X = -18.5, Z = 7.4)
         * ============================================================================
         */
        const TRADA_POS = { x: -18.5, z: 7.4 };

        function createPlasticStoolMesh(colorHex) {
            const stool = new THREE.Group();
            const mat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.45 });
            const top = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.05, 0.34), mat);
            top.position.y = 0.28;
            addArchitecturalEdges(top, 0xffffff, 0.25);

            [[-0.12, -0.12], [0.12, -0.12], [-0.12, 0.12], [0.12, 0.12]].forEach(([lx, lz]) => {
                const leg = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.28, 0.055), mat);
                leg.position.set(lx, 0.14, lz);
                stool.add(leg);
            });
            stool.add(top);
            return stool;
        }

        function buildTraDaSidewalkStall() {
            const stall = new THREE.Group();
            stall.position.set(TRADA_POS.x, -0.32, TRADA_POS.z);

            const woodMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.75 });
            const plasticBlueMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.4 });
            const teaAmberMat = new THREE.MeshStandardMaterial({
                color: 0xd97706,
                emissive: 0xb45309,
                emissiveIntensity: 0.25,
                transparent: true,
                opacity: 0.88
            });

            const tableTop = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.06, 0.78), woodMat);
            tableTop.position.set(0, 0.48, 0);
            tableTop.castShadow = true;
            addArchitecturalEdges(tableTop, 0x451a03, 0.5);
            stall.add(tableTop);

            [[-0.58, -0.32], [0.58, -0.32], [-0.58, 0.32], [0.58, 0.32]].forEach(([lx, lz]) => {
                const leg = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.48, 0.07), woodMat);
                leg.position.set(lx, 0.24, lz);
                stall.add(leg);
            });

            const jug = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.48, 16), plasticBlueMat);
            jug.position.set(-0.35, 0.75, -0.08);
            const jugLid = new THREE.Mesh(
                new THREE.CylinderGeometry(0.23, 0.23, 0.07, 16),
                new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 })
            );
            jugLid.position.set(-0.35, 1.02, -0.08);
            stall.add(jug, jugLid);

            const tray = new THREE.Mesh(
                new THREE.BoxGeometry(0.55, 0.03, 0.38),
                new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.5 })
            );
            tray.position.set(0.18, 0.52, 0.08);
            stall.add(tray);

            [[0.06, 0.02], [0.22, 0.02], [0.14, 0.16], [0.3, 0.14]].forEach(([gx, gz]) => {
                const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.038, 0.12, 10), teaAmberMat);
                glass.position.set(gx, 0.59, gz);
                stall.add(glass);
            });

            const jar = new THREE.Mesh(
                new THREE.CylinderGeometry(0.11, 0.11, 0.24, 12),
                new THREE.MeshStandardMaterial({ color: 0x44403c, roughness: 0.4 })
            );
            jar.position.set(0.48, 0.63, -0.18);
            const jarCap = new THREE.Mesh(
                new THREE.CylinderGeometry(0.115, 0.115, 0.04, 12),
                new THREE.MeshStandardMaterial({ color: 0xdc2626 })
            );
            jarCap.position.set(0.48, 0.76, -0.18);
            stall.add(jar, jarCap);

            const dieuCay = new THREE.Mesh(
                new THREE.CylinderGeometry(0.042, 0.048, 0.68, 10),
                new THREE.MeshStandardMaterial({ color: 0xa16207, roughness: 0.65 })
            );
            dieuCay.position.set(-0.74, 0.34, 0.15);
            dieuCay.rotation.z = 0.16;
            stall.add(dieuCay);

            const boardLegL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.05, 0.06), woodMat);
            boardLegL.position.set(-1.35, 0.52, -0.2);
            const boardLegR = boardLegL.clone();
            boardLegR.position.x = -0.55;
            const signBoard = new THREE.Mesh(
                new THREE.BoxGeometry(0.95, 0.46, 0.05),
                new THREE.MeshStandardMaterial({
                    map: createSignTexture('TRÀ ĐÁ VỈA HÈ • BÀ BA', '#14532d', '#fde047', '#f59e0b', 'Trà Đá • Hướng Dương • Nhân Trần')
                })
            );
            signBoard.position.set(-0.95, 0.76, -0.18);
            signBoard.rotation.y = 0.28;
            stall.add(boardLegL, boardLegR, signBoard);

            const stoolCoords = [
                { x: 0.0, z: -0.68, col: 0xdc2626 },
                { x: -0.85, z: 0.65, col: 0x2563eb },
                { x: 0.05, z: 0.85, col: 0xdc2626 },
                { x: 0.95, z: 0.65, col: 0x2563eb },
                { x: 1.15, z: -0.15, col: 0xdc2626 }
            ];
            stoolCoords.forEach(sc => {
                const st = createPlasticStoolMesh(sc.col);
                st.position.set(sc.x, 0, sc.z);
                stall.add(st);
            });

            scene.add(stall);
        }

        function createTeaStallLifeAndBreakWorkers() {
            const labelsContainer = document.getElementById('labels-container');

            function createStreetCharacter({ name, tag, gender = 'Nam', hairStyle = 'short', shirtHex, lowerHex, hasConicalHat = false, hasLanyard = false, showBubble = false }) {
                const rig = buildArticulatedHumanMesh({
                    gender,
                    hairStyle,
                    shirtColor: shirtHex,
                    lowerColor: lowerHex,
                    isVipSuit: false
                });

                if (hasConicalHat) {
                    const nonLa = new THREE.Mesh(
                        new THREE.ConeGeometry(0.36, 0.22, 20),
                        new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.65, side: THREE.DoubleSide })
                    );
                    nonLa.position.set(0, 0.36, 0.02);
                    nonLa.rotation.x = -0.12;
                    rig.headPivot.add(nonLa);
                }

                if (hasLanyard) {
                    const lanyard = new THREE.Mesh(
                        new THREE.BoxGeometry(0.16, 0.22, 0.22),
                        matGlow(0x38bdf8, 0.45)
                    );
                    lanyard.position.set(0, 0.36, 0);
                    rig.hipGroup.add(lanyard);
                }

                const teaCup = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.042, 0.035, 0.11, 10),
                    new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.3 })
                );
                teaCup.position.set(0, -0.21, 0.05);
                teaCup.visible = false;
                rig.rightForearmPivot.add(teaCup);

                scene.add(rig.charRoot);

                let bubble = null;
                if (showBubble) {
                    bubble = document.createElement('div');
                    bubble.className = 'staff-bubble trada-bubble';
                    bubble.innerHTML = `
                        <div class="staff-bubble-header">
                            <span>${name}</span>
                            <span>${tag}</span>
                        </div>
                        <div class="staff-bubble-text">Rót trà đá mời khách...</div>
                    `;
                    labelsContainer.appendChild(bubble);
                }

                return {
                    name,
                    root: rig.charRoot,
                    hipGroup: rig.hipGroup,
                    headPivot: rig.headPivot,
                    leftArmPivot: rig.leftArmPivot,
                    leftForearmPivot: rig.leftForearmPivot,
                    rightArmPivot: rig.rightArmPivot,
                    rightForearmPivot: rig.rightForearmPivot,
                    leftThighPivot: rig.leftThighPivot,
                    rightThighPivot: rig.rightThighPivot,
                    leftShinPivot: rig.leftShinPivot,
                    rightShinPivot: rig.rightShinPivot,
                    teaCup,
                    bubble,
                    isSitting: true,
                    waypoints: [],
                    onArrive: null,
                    phase: Math.random() * 4,
                    setBubbleText(txt) {
                        if (bubble) bubble.querySelector('.staff-bubble-text').textContent = txt;
                    }
                };
            }

            // Bà Ba bán nước trà đá (Nữ, nón lá, áo bà ba hồng)
            const baBa = createStreetCharacter({
                name: 'Bà Ba Trà Đá', tag: 'Vỉa Hè', gender: 'Nữ', hairStyle: 'long',
                shirtHex: 0xf472b6, lowerHex: 0x1c1917,
                hasConicalHat: true, showBubble: true
            });
            baBa.root.position.set(TRADA_POS.x + 0.0, -0.32, TRADA_POS.z - 0.68);
            baBa.root.rotation.y = 0;
            baBa.roleType = 'vendor';
            baBa.setBubbleText('Mời các cô chú uống trà đá!');
            teaStallActors.push(baBa);

            const patron1 = createStreetCharacter({
                name: 'Chú Tư Xe Ôm', tag: 'Khách', gender: 'Nam', hairStyle: 'short',
                shirtHex: 0x38bdf8, lowerHex: 0x334155,
                showBubble: false
            });
            patron1.root.position.set(TRADA_POS.x - 0.85, -0.32, TRADA_POS.z + 0.65);
            patron1.root.rotation.y = Math.PI * 0.78;
            patron1.teaCup.visible = true;
            patron1.roleType = 'patron';
            teaStallActors.push(patron1);

            const patron2 = createStreetCharacter({
                name: 'Chị Hoa Phố', tag: 'Khách', gender: 'Nữ', hairStyle: 'ponytail',
                shirtHex: 0xf59e0b, lowerHex: 0x1e293b,
                showBubble: false
            });
            patron2.root.position.set(TRADA_POS.x + 0.05, -0.32, TRADA_POS.z + 0.85);
            patron2.root.rotation.y = Math.PI * 0.95;
            patron2.teaCup.visible = true;
            patron2.roleType = 'patron';
            teaStallActors.push(patron2);

            // 1 Nam & 1 Nữ nhân viên công ty ra nghỉ giải lao uống trà đá
            const workerBreakConfigs = [
                {
                    name: 'NV Hoàng (Nam)', tag: 'Giải Lao', gender: 'Nam', hairStyle: 'short',
                    shirtHex: 0x0284c7, lowerHex: 0x0f172a,
                    doorX: -5.2, seatX: TRADA_POS.x + 0.95, seatZ: TRADA_POS.z + 0.65,
                    seatRot: -Math.PI * 0.72, timer: 1.5
                },
                {
                    name: 'NV Phương (Nữ)', tag: 'Giải Lao', gender: 'Nữ', hairStyle: 'ponytail',
                    shirtHex: 0x0d9488, lowerHex: 0x1e293b,
                    doorX: -4.2, seatX: TRADA_POS.x + 1.15, seatZ: TRADA_POS.z - 0.15,
                    seatRot: -Math.PI * 0.55, timer: 5.5
                }
            ];

            workerBreakConfigs.forEach(wc => {
                const wk = createStreetCharacter({
                    name: wc.name, tag: wc.tag, gender: wc.gender, hairStyle: wc.hairStyle,
                    shirtHex: wc.shirtHex, lowerHex: wc.lowerHex,
                    hasLanyard: true, showBubble: true
                });
                wk.roleType = 'office_break';
                wk.breakState = 'IN_OFFICE';
                wk.breakTimer = wc.timer;
                wk.cfg = wc;
                wk.isSitting = false;
                wk.root.position.set(wc.doorX, -0.32, 2.2);
                wk.root.visible = false;
                teaStallActors.push(wk);
            });

            const pedConfigs = [
                { x: -30, z: 9.2, dir: 1, minX: -38, maxX: -12, speed: 1.1, shirt: 0xe11d48 },
                { x: 16, z: 9.2, dir: 1, minX: 11, maxX: 38, speed: 1.05, shirt: 0x0284c7 },
                { x: -18, z: 19.4, dir: 1, minX: -36, maxX: 36, speed: 1.15, shirt: 0x16a34a },
                { x: 24, z: 20.6, dir: -1, minX: -36, maxX: 36, speed: 1.0, shirt: 0xd97706 }
            ];
            pedConfigs.forEach((pc, i) => {
                const ped = createSimplePedestrian(pc.shirt);
                ped.group.position.set(pc.x, -0.32, pc.z);
                ped.group.rotation.y = pc.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
                ped.userData = { ...pc, phase: i * 1.4 };
                scene.add(ped.group);
                pedestriansList.push(ped);
            });
        }

        function createSimplePedestrian(shirtHex) {
            const group = new THREE.Group();
            const body = new THREE.Mesh(
                new THREE.CylinderGeometry(0.14, 0.16, 0.75, 10),
                new THREE.MeshStandardMaterial({ color: shirtHex, roughness: 0.6 })
            );
            body.position.y = 0.55;
            const head = new THREE.Mesh(
                new THREE.SphereGeometry(0.14, 12, 12),
                new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.5 })
            );
            head.position.y = 1.08;
            const legL = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.35, 0.1), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
            legL.position.set(-0.07, 0.18, 0);
            const legR = legL.clone();
            legR.position.x = 0.07;
            group.add(body, head, legL, legR);
            return { group, legL, legR };
        }

        function updateTeaStallAndBreakWorkers(dt, elapsed) {
            teaStallActors.forEach(actor => {
                if (actor.roleType === 'office_break') {
                    if (actor.breakState === 'IN_OFFICE') {
                        actor.breakTimer -= dt;
                        if (actor.breakTimer <= 0) {
                            actor.breakState = 'WALK_TO_STALL';
                            actor.root.visible = true;
                            actor.isSitting = false;
                            actor.teaCup.visible = false;
                            actor.root.position.set(actor.cfg.doorX, -0.32, 2.2);
                            actor.setBubbleText('Ra quán Bà Ba làm cốc trà đá...');
                            actor.waypoints = [
                                { x: actor.cfg.doorX, z: 7.4 },
                                { x: actor.cfg.seatX + 0.6, z: 7.4 },
                                { x: actor.cfg.seatX, z: actor.cfg.seatZ }
                            ];
                            actor.onArrive = () => {
                                actor.breakState = 'DRINKING';
                                actor.isSitting = true;
                                actor.teaCup.visible = true;
                                actor.root.rotation.y = actor.cfg.seatRot;
                                actor.breakTimer = 9.5;
                                actor.setBubbleText('Uống trà đá & trò chuyện giải lao');
                            };
                        }
                    } else if (actor.breakState === 'DRINKING') {
                        actor.breakTimer -= dt;
                        if (actor.breakTimer <= 0) {
                            actor.breakState = 'WALK_BACK';
                            actor.isSitting = false;
                            actor.teaCup.visible = false;
                            actor.setBubbleText('Hết giờ nghỉ, quay lại làm việc!');
                            actor.waypoints = [
                                { x: actor.cfg.seatX + 0.6, z: 7.4 },
                                { x: actor.cfg.doorX, z: 7.4 },
                                { x: actor.cfg.doorX, z: 2.2 }
                            ];
                            actor.onArrive = () => {
                                actor.breakState = 'IN_OFFICE';
                                actor.root.visible = false;
                                actor.breakTimer = 8.0 + Math.random() * 5.0;
                            };
                        }
                    }
                }

                if (actor.waypoints.length > 0) {
                    const wp = actor.waypoints[0];
                    const dx = wp.x - actor.root.position.x;
                    const dz = wp.z - actor.root.position.z;
                    const dist = Math.hypot(dx, dz);
                    if (dist < 0.08) {
                        actor.root.position.x = wp.x;
                        actor.root.position.z = wp.z;
                        actor.waypoints.shift();
                        if (actor.waypoints.length === 0 && actor.onArrive) {
                            const cb = actor.onArrive;
                            actor.onArrive = null;
                            cb();
                        }
                    } else {
                        const speed = 1.9;
                        actor.root.position.x += (dx / dist) * speed * dt;
                        actor.root.position.z += (dz / dist) * speed * dt;
                        actor.root.rotation.y = Math.atan2(dx, dz);

                        const sw = Math.sin(elapsed * 8.0 + actor.phase) * 0.42;
                        actor.leftThighPivot.rotation.x = sw;
                        actor.rightThighPivot.rotation.x = -sw;
                        actor.leftShinPivot.rotation.x = 0;
                        actor.rightShinPivot.rotation.x = 0;
                        actor.leftArmPivot.rotation.x = -sw * 0.7;
                        actor.rightArmPivot.rotation.x = sw * 0.7;
                        actor.hipGroup.position.y = 0.62;
                    }
                } else if (actor.isSitting) {
                    actor.hipGroup.position.y = 0.34;
                    actor.leftThighPivot.rotation.x = -Math.PI / 2;
                    actor.leftShinPivot.rotation.x = Math.PI / 2;
                    actor.rightThighPivot.rotation.x = -Math.PI / 2;
                    actor.rightShinPivot.rotation.x = Math.PI / 2;

                    const wave = Math.sin(elapsed * 2.2 + actor.phase);
                    if (actor.roleType === 'vendor') {
                        actor.rightArmPivot.rotation.x = -0.65 + wave * 0.25;
                        actor.rightForearmPivot.rotation.x = -0.4;
                        actor.leftArmPivot.rotation.x = -0.45 - wave * 0.18;
                        actor.headPivot.rotation.y = Math.sin(elapsed * 1.1) * 0.22;
                    } else {
                        const sip = Math.max(0, Math.sin(elapsed * 1.5 + actor.phase));
                        actor.rightArmPivot.rotation.x = -0.55 - sip * 0.65;
                        actor.rightForearmPivot.rotation.x = -0.45 - sip * 0.55;
                        actor.leftArmPivot.rotation.x = -0.45 + Math.cos(elapsed * 2.6 + actor.phase) * 0.2;
                        actor.headPivot.rotation.y = Math.sin(elapsed * 1.2 + actor.phase) * 0.18;
                    }
                }
            });
        }

        /**
         * ============================================================================
         * 7. XÂY DỰNG TÒA NHÀ 5 TẦNG • 15 PHÒNG BAN
         * ============================================================================
         */
        function buildOfficeChair(parent, x, z, rotY = 0, accent = 0x0d9488) {
            const chair = new THREE.Group();
            chair.position.set(x, 0, z);
            chair.rotation.y = rotY;

            const metalMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6, roughness: 0.3 });
            const seatMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 });

            const base = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.28, 0.04, 16), metalMat);
            base.position.y = 0.02;
            const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.36, 10), metalMat);
            stem.position.y = 0.2;

            const seat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.07, 0.46), seatMat);
            seat.position.y = 0.4;
            addArchitecturalEdges(seat, accent, 0.4);

            const back = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.44, 0.06), seatMat);
            back.position.set(0, 0.68, -0.2);
            addArchitecturalEdges(back, accent, 0.45);

            chair.add(base, stem, seat, back);
            parent.add(chair);
            return chair;
        }

        function buildWorkstation(parent, x, z, screenType, options = {}) {
            const deskGroup = new THREE.Group();
            deskGroup.position.set(x, 0, z);
            if (options.rotY) deskGroup.rotation.y = options.rotY;

            const deskW = options.width || 2.3;
            const deskD = 1.0;
            const deskH = 0.74;

            const topMat = new THREE.MeshStandardMaterial({
                color: options.exec ? 0x78350f : 0xe7dec8,
                roughness: 0.4
            });
            const legMat = new THREE.MeshStandardMaterial({ color: 0x1c1917, metalness: 0.55, roughness: 0.35 });

            const top = new THREE.Mesh(new THREE.BoxGeometry(deskW, 0.06, deskD), topMat);
            top.position.y = deskH;
            top.castShadow = true;
            addArchitecturalEdges(top, options.accent || 0x0d9488, 0.45);
            deskGroup.add(top);

            [[-deskW / 2 + 0.12, -deskD / 2 + 0.12], [deskW / 2 - 0.12, -deskD / 2 + 0.12],
             [-deskW / 2 + 0.12, deskD / 2 - 0.12], [deskW / 2 - 0.12, deskD / 2 - 0.12]].forEach(([lx, lz]) => {
                const leg = new THREE.Mesh(new THREE.BoxGeometry(0.055, deskH, 0.055), legMat);
                leg.position.set(lx, deskH / 2, lz);
                deskGroup.add(leg);
            });

            const kb = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.025, 0.16), matGlow(options.accent || 0x2dd4bf, 0.25));
            kb.position.set(0, deskH + 0.04, 0.16);
            deskGroup.add(kb);

            const monitors = options.dual ? [-0.46, 0.46] : [0];
            monitors.forEach(mx => {
                const stand = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.2, 0.06), legMat);
                stand.position.set(mx, deskH + 0.12, -0.24);

                const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.48, 0.04), legMat);
                bezel.position.set(mx, deskH + 0.36, -0.22);
                addArchitecturalEdges(bezel, options.accent || 0x0d9488, 0.5);

                const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.43), createMonitorMaterial(screenType));
                screen.position.set(mx, deskH + 0.36, -0.198);

                deskGroup.add(stand, bezel, screen);
            });

            parent.add(deskGroup);
            return deskGroup;
        }

        let rooftopGroup, rooftopEmblem;
        function buildBuilding5Floors() {
            buildingGroup = new THREE.Group();
            scene.add(buildingGroup);

            const slabMat = new THREE.MeshStandardMaterial({ color: 0x292524, roughness: 0.5, metalness: 0.4 });
            const wallBackMat = new THREE.MeshStandardMaterial({ color: 0xe8dfd1, roughness: 0.75 });
            const divDepth = 4.1;
            const divCenterZ = -BUILDING_D / 2 + divDepth / 2;
            const wallDivMat = new THREE.MeshStandardMaterial({ color: 0xd6cbb9, roughness: 0.72 });
            const glassRailMat = new THREE.MeshPhysicalMaterial({
                color: 0x2dd4bf,
                transparent: true,
                opacity: 0.22,
                roughness: 0.12,
                depthWrite: false
            });

            for (let f = 1; f <= 5; f++) {
                const fGroup = new THREE.Group();
                const baseY = (f - 1) * (FLOOR_H + 0.16);
                fGroup.position.y = baseY;
                fGroup.userData = { baseY, floor: f };

                const shellGroup = new THREE.Group();
                floorShellGroups[f] = shellGroup;
                fGroup.add(shellGroup);

                const accentInt = TIER_COLORS[f].int;
                const neonTrimMat = matGlow(accentInt, 0.48);

                const slab = new THREE.Mesh(new THREE.BoxGeometry(BUILDING_W + 0.32, SLAB_THICK, BUILDING_D + 0.32), slabMat);
                slab.position.y = SLAB_THICK / 2;
                slab.receiveShadow = true;
                slab.castShadow = true;
                addArchitecturalEdges(slab, accentInt, 0.42);
                shellGroup.add(slab);

                const neonBar = new THREE.Mesh(new THREE.BoxGeometry(BUILDING_W + 0.36, 0.08, 0.08), neonTrimMat);
                neonBar.position.set(0, SLAB_THICK * 0.65, BUILDING_D / 2 + 0.16);
                shellGroup.add(neonBar);

                const floorY = SLAB_THICK;

                const backWall = new THREE.Mesh(new THREE.BoxGeometry(BUILDING_W, WALL_H, WALL_THICK), wallBackMat);
                backWall.position.set(0, floorY + WALL_H / 2, -BUILDING_D / 2 + WALL_THICK / 2);
                backWall.receiveShadow = true;
                addArchitecturalEdges(backWall, 0x57534e, 0.45);
                shellGroup.add(backWall);

                [-12.0 + WALL_THICK / 2, -4.0, 4.0, 12.0 - WALL_THICK / 2].forEach(dx => {
                    const divWall = new THREE.Mesh(new THREE.BoxGeometry(WALL_THICK, WALL_H, divDepth), wallDivMat);
                    divWall.position.set(dx, floorY + WALL_H / 2, divCenterZ);
                    divWall.receiveShadow = true;
                    addArchitecturalEdges(divWall, 0x44403c, 0.5);
                    shellGroup.add(divWall);
                });

                const frontGlassRail = new THREE.Mesh(new THREE.BoxGeometry(BUILDING_W, 0.38, 0.04), glassRailMat);
                frontGlassRail.position.set(0, floorY + 0.19, BUILDING_D / 2 - 0.04);
                addArchitecturalEdges(frontGlassRail, accentInt, 0.45);
                shellGroup.add(frontGlassRail);

                const floorRooms = ROOMS_DATA.filter(r => r.floor === f);
                floorRooms.forEach(room => {
                    const roomGroup = new THREE.Group();
                    const rx = BAY_CENTER_X[room.bay];
                    roomGroup.position.set(rx, floorY, 0);

                    const floorPlane = new THREE.Mesh(
                        new THREE.PlaneGeometry(ROOM_W - 0.18, BUILDING_D - 0.18),
                        new THREE.MeshStandardMaterial({ map: createRoomFloorTexture(room.floor, room.roomCode), roughness: 0.75 })
                    );
                    floorPlane.rotation.x = -Math.PI / 2;
                    floorPlane.position.y = 0.015;
                    floorPlane.receiveShadow = true;
                    roomGroup.add(floorPlane);

                    addWallPlaque(roomGroup, room);
                    buildRoomProps(roomGroup, room);

                    const hitMesh = new THREE.Mesh(
                        new THREE.BoxGeometry(ROOM_W - 0.24, WALL_H, BUILDING_D - 0.24),
                        new THREE.MeshBasicMaterial({ color: accentInt, transparent: true, opacity: 0.0, depthWrite: false })
                    );
                    hitMesh.position.y = WALL_H / 2;
                    hitMesh.userData = { roomId: room.id };
                    roomGroup.add(hitMesh);

                    roomMeshes[room.id] = hitMesh;
                    roomContainers[room.id] = roomGroup;
                    fGroup.add(roomGroup);
                });

                floorGroups[f] = fGroup;
                buildingGroup.add(fGroup);
            }

            buildRooftopCrown();
        }

        function addWallPlaque(group, room) {
            const tex = createWallPlaqueTexture(room);
            const wallZ = -BUILDING_D / 2 + WALL_THICK + 0.03;
            const plaque = new THREE.Mesh(
                new THREE.PlaneGeometry(2.65, 0.52),
                new THREE.MeshBasicMaterial({ map: tex })
            );
            plaque.position.set(-ROOM_W / 2 + 1.55, WALL_H - 0.4, wallZ);
            group.add(plaque);
        }

        function buildRooftopCrown() {
            rooftopGroup = new THREE.Group();
            rooftopGroup.position.y = 5 * (FLOOR_H + 0.16);

            const roofSlab = new THREE.Mesh(
                new THREE.BoxGeometry(BUILDING_W + 0.32, 0.26, BUILDING_D + 0.32),
                new THREE.MeshStandardMaterial({ color: 0x292524, roughness: 0.5, metalness: 0.45 })
            );
            roofSlab.position.y = 0.13;
            addArchitecturalEdges(roofSlab, 0xf59e0b, 0.5);
            rooftopGroup.add(roofSlab);

            const roofSignTex = createSignTexture('AI HR AGENT HUB • 5 TẦNG • 15 PHÒNG BAN', '#1c1917', '#fbbf24', '#0d9488');
            const roofSign = new THREE.Mesh(
                new THREE.BoxGeometry(11.5, 1.05, 0.22),
                new THREE.MeshStandardMaterial({ map: roofSignTex, emissiveMap: roofSignTex, emissive: new THREE.Color(0xffffff), emissiveIntensity: 0.32 })
            );
            roofSign.position.set(0, 0.85, BUILDING_D / 2 - 0.15);
            rooftopGroup.add(roofSign);

            const solarMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, metalness: 0.65, roughness: 0.28 });
            [-8.4, 8.4].forEach(sx => {
                const panel = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.08, 2.2), solarMat);
                panel.position.set(sx, 0.55, -0.4);
                panel.rotation.x = 0.22;
                addArchitecturalEdges(panel, 0x38bdf8, 0.5);
                rooftopGroup.add(panel);
            });

            rooftopEmblem = new THREE.Group();
            rooftopEmblem.position.set(0, 2.25, -0.6);

            const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.05, 12, 32), matGlow(0x0d9488, 0.55));
            const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.04, 12, 32), matGlow(0xf59e0b, 0.55));
            ring2.rotation.x = Math.PI / 3;
            const coreSphere = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 1), matGlow(0x38bdf8, 0.75));

            rooftopEmblem.add(ring1, ring2, coreSphere);
            rooftopGroup.add(rooftopEmblem);

            buildingGroup.add(rooftopGroup);
        }

        function buildRoomProps(group, room) {
            const accent = TIER_COLORS[room.floor].int;
            const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.45, metalness: 0.55 });
            const rackMat = new THREE.MeshStandardMaterial({ color: 0x292524, roughness: 0.5, metalness: 0.45 });
            const backWallZ = -BUILDING_D / 2 + WALL_THICK + 0.04;

            const wallTV = new THREE.Mesh(new THREE.PlaneGeometry(2.85, 1.32), createMonitorMaterial(room.screen));
            wallTV.position.set(1.4, 1.95, backWallZ);
            group.add(wallTV);
            if (room.id === 'p401') interactiveDevices.payrollWallTV = wallTV;
            if (room.id === 'p503') interactiveDevices.execWallTV = wallTV;

            switch (room.prop) {
                case 'faceid': {
                    [-1.6, 0.2].forEach((gx, idx) => {
                        const unit = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.05, 1.35), darkMetal);
                        unit.position.set(gx, 0.525, 0.1);
                        addArchitecturalEdges(unit, 0x0d9488, 0.6);
                        group.add(unit);

                        const archMat = matGlow(0x0d9488, 0.5);
                        const arch = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.045, 10, 24, Math.PI), archMat);
                        arch.position.set(gx + 0.55, 1.5, 0.1);
                        group.add(arch);

                        const flap = new THREE.Mesh(
                            new THREE.BoxGeometry(0.58, 0.62, 0.05),
                            new THREE.MeshStandardMaterial({ color: 0x2dd4bf, transparent: true, opacity: 0.65 })
                        );
                        flap.position.set(gx + 0.55, 0.68, 0.1);
                        group.add(flap);

                        if (idx === 0) {
                            const laser = new THREE.Mesh(
                                new THREE.PlaneGeometry(1.05, 0.05),
                                new THREE.MeshBasicMaterial({ color: 0x22c55e, side: THREE.DoubleSide })
                            );
                            laser.position.set(gx + 0.55, 1.48, 0.9);
                            laser.visible = false;
                            group.add(laser);

                            const faceScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.52), createMonitorMaterial('faceid'));
                            faceScreen.position.set(gx + 1.15, 1.5, 0.5);
                            group.add(faceScreen);

                            interactiveDevices.faceidGate = { archMat, flap, laser, faceScreen };
                        }
                    });
                    break;
                }

                case 'kiosk': {
                    [-1.3, 1.3].forEach((kx, idx) => {
                        const stand = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.2, 0.5), darkMetal);
                        stand.position.set(kx, 0.6, -0.5);
                        addArchitecturalEdges(stand, 0x0d9488, 0.6);
                        const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.56), createMonitorMaterial('kiosk'));
                        scr.position.set(kx, 1.36, -0.36);
                        scr.rotation.x = -Math.PI / 4;
                        group.add(stand, scr);
                        if (idx === 0) interactiveDevices.kioskScreen = scr;
                    });
                    break;
                }

                case 'helpdesk': {
                    const counter = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.02, 0.85), rackMat);
                    counter.position.set(0, 0.51, -0.5);
                    addArchitecturalEdges(counter, 0xf59e0b, 0.55);
                    group.add(counter);
                    buildWorkstation(group, 0, -0.5, room.screen, { dual: true, width: 2.6, accent });
                    buildOfficeChair(group, 0, -1.25, 0, accent);
                    break;
                }

                case 'telemetry': {
                    [-2.6, -1.4].forEach((rx, i) => {
                        const rack = new THREE.Mesh(new THREE.BoxGeometry(0.95, 2.25, 0.85), rackMat);
                        rack.position.set(rx, 1.125, -1.6);
                        addArchitecturalEdges(rack, 0x3b82f6, 0.6);
                        const led = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.09, 0.04), matGlow(i === 0 ? 0x22c55e : 0x38bdf8, 0.75));
                        led.position.set(rx, 1.85, -1.16);
                        group.add(rack, led);
                        animatedObjects.push({ type: 'led', mesh: led, phase: i * 1.3 });
                    });
                    buildWorkstation(group, 0.8, -0.4, room.screen, { dual: true, width: 2.4, accent });
                    buildOfficeChair(group, 0.8, 0.35, Math.PI, accent);
                    break;
                }

                case 'rag_crystals': {
                    [-2.5, -1.4, -0.3].forEach((cx, i) => {
                        const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.45, 16), darkMetal);
                        ped.position.set(cx, 0.225, -1.3);
                        const crystal = new THREE.Mesh(
                            new THREE.OctahedronGeometry(0.38, 0),
                            new THREE.MeshStandardMaterial({ color: 0xa855f7, emissive: 0x8b5cf6, emissiveIntensity: 0.6, roughness: 0.2 })
                        );
                        crystal.position.set(cx, 1.15, -1.3);
                        group.add(ped, crystal);
                        animatedObjects.push({ type: 'crystal', mesh: crystal, phase: i * 1.1 });
                    });
                    buildWorkstation(group, 1.5, -0.4, room.screen, { dual: false, width: 2.1, accent });
                    buildOfficeChair(group, 1.5, 0.35, Math.PI, accent);
                    break;
                }

                case 'hologram': {
                    const pod = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.4, 0.4, 24), darkMetal);
                    pod.position.set(-1.2, 0.2, 0.1);
                    addArchitecturalEdges(pod, 0xa855f7, 0.65);

                    const core = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 20), matGlow(0xa855f7, 0.7));
                    core.position.set(-1.2, 1.5, 0.1);
                    const r1 = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.035, 10, 28), matGlow(0x38bdf8, 0.65));
                    r1.position.set(-1.2, 1.5, 0.1);
                    const r2 = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.03, 10, 28), matGlow(0xfbbf24, 0.65));
                    r2.position.set(-1.2, 1.5, 0.1);

                    group.add(pod, core, r1, r2);
                    animatedObjects.push({ type: 'holo', r1, r2, core });
                    interactiveDevices.aiHologram = { core, r1, r2 };

                    buildWorkstation(group, 1.7, -0.5, room.screen, { dual: true, width: 2.3, accent });
                    buildOfficeChair(group, 1.7, 0.25, Math.PI, accent);
                    break;
                }

                case 'security_vault': {
                    const pod = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.2, 0.35, 20), darkMetal);
                    pod.position.set(-1.5, 0.175, -0.2);
                    addArchitecturalEdges(pod, 0xf59e0b, 0.6);

                    const shieldMat = new THREE.MeshStandardMaterial({
                        color: 0xf59e0b,
                        emissive: 0xf59e0b,
                        emissiveIntensity: 0.6,
                        roughness: 0.25
                    });
                    const shield = new THREE.Mesh(new THREE.OctahedronGeometry(0.65, 1), shieldMat);
                    shield.position.set(-1.5, 1.45, -0.2);
                    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.04, 12, 28), matGlow(0x38bdf8, 0.55));
                    ring.position.set(-1.5, 1.45, -0.2);
                    ring.rotation.x = Math.PI / 2;

                    group.add(pod, shield, ring);
                    animatedObjects.push({ type: 'shield', shield, ring });
                    interactiveDevices.securityShield = { shieldMat, shield };

                    buildWorkstation(group, 1.4, -0.4, room.screen, { dual: true, width: 2.3, accent });
                    buildOfficeChair(group, 1.4, 0.35, Math.PI, accent);
                    break;
                }

                case 'chro_bi': {
                    const biBase = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.14, 0.95), darkMetal);
                    biBase.position.set(-2.2, 0.07, 0.3);
                    group.add(biBase);
                    [0.55, 0.95, 0.78, 1.42].forEach((bh, i) => {
                        const cols = [0x0d9488, 0x3b82f6, 0x8b5cf6, 0x10b981];
                        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.28, bh, 0.28), matGlow(cols[i], 0.42));
                        bar.position.set(-2.85 + i * 0.42, 0.14 + bh / 2, 0.3);
                        addArchitecturalEdges(bar, 0xffffff, 0.35);
                        group.add(bar);
                    });

                    buildWorkstation(group, 1.2, -0.4, room.screen, { exec: true, dual: true, width: 2.6, accent: 0xf59e0b });
                    buildOfficeChair(group, 1.2, 0.35, Math.PI, 0xf59e0b);
                    break;
                }

                case 'exec_vip_room': {
                    const confTable = new THREE.Mesh(
                        new THREE.BoxGeometry(3.2, 0.08, 1.3),
                        new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.35 })
                    );
                    confTable.position.set(0, 0.74, 0.1);
                    addArchitecturalEdges(confTable, 0xfbbf24, 0.65);
                    const pedestal = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.72, 0.6), darkMetal);
                    pedestal.position.set(0, 0.36, 0.1);
                    group.add(confTable, pedestal);

                    buildOfficeChair(group, 0, -0.75, 0, 0xf59e0b);
                    buildOfficeChair(group, 0, 0.95, Math.PI, 0x0d9488);
                    break;
                }

                default: {
                    const isDual = (room.prop === 'desk_dual' || room.prop === 'payroll_engine');
                    buildWorkstation(group, 0, -0.4, room.screen, { dual: isDual, width: isDual ? 2.5 : 2.1, accent });
                    buildOfficeChair(group, 0, 0.35, Math.PI, accent);
                    break;
                }
            }
        }

        /**
         * ============================================================================
         * 8. TRỤC CÁP QUANG BÊN TRÁI (X=-13.2) & THANG MÁY KÍNH BÊN PHẢI (X=+13.6)
         * ============================================================================
         */
        let fiberCoreMat;
        function buildLeftFiberOpticColumn() {
            const fiberGroup = new THREE.Group();
            const totalH = 5 * (FLOOR_H + 0.16);

            const tubeGlass = new THREE.MeshPhysicalMaterial({
                color: 0x2dd4bf,
                transparent: true,
                opacity: 0.22,
                roughness: 0.1,
                depthWrite: false
            });
            fiberCoreMat = matGlow(0x0d9488, 0.65);
            const coreBeam = new THREE.Mesh(
                new THREE.CylinderGeometry(0.14, 0.14, totalH, 16),
                fiberCoreMat
            );
            coreBeam.position.set(FIBER_COLUMN_X, totalH / 2, 0);

            const outerTube = new THREE.Mesh(
                new THREE.CylinderGeometry(0.45, 0.45, totalH, 20),
                tubeGlass
            );
            outerTube.position.set(FIBER_COLUMN_X, totalH / 2, 0);
            fiberGroup.add(coreBeam, outerTube);

            for (let f = 1; f <= 5; f++) {
                const fy = getFloorElevation(f) + 1.2;
                const ring = new THREE.Mesh(
                    new THREE.TorusGeometry(0.55, 0.05, 10, 24),
                    matGlow(TIER_COLORS[f].int, 0.65)
                );
                ring.position.set(FIBER_COLUMN_X, fy, 0);
                ring.rotation.x = Math.PI / 2;

                const bridge = new THREE.Mesh(
                    new THREE.BoxGeometry(1.3, 0.12, 0.28),
                    matGlow(TIER_COLORS[f].int, 0.48)
                );
                bridge.position.set(FIBER_COLUMN_X + 0.65, fy, 0);
                fiberGroup.add(ring, bridge);
            }

            buildingGroup.add(fiberGroup);
        }

        function spawnFiberDataPulse(fromFloor, toFloor, colorHex = 0x2dd4bf) {
            const startY = getFloorElevation(fromFloor) + 1.2;
            const endY = getFloorElevation(toFloor) + 1.2;
            const pulse = new THREE.Mesh(
                new THREE.SphereGeometry(0.32, 14, 14),
                matGlow(colorHex, 0.95)
            );
            pulse.position.set(FIBER_COLUMN_X, startY, 0);
            buildingGroup.add(pulse);

            vfxParticles.push({
                type: 'fiber_pulse',
                mesh: pulse,
                startY,
                endY,
                progress: 0,
                duration: 0.9
            });
        }

        function spawnCodeBurst(worldX, worldY, worldZ, colorHex = 0x10b981, count = 6) {
            for (let i = 0; i < count; i++) {
                const box = new THREE.Mesh(
                    new THREE.BoxGeometry(0.13, 0.075, 0.035),
                    matGlow(colorHex, 0.85)
                );
                box.position.set(
                    worldX + (Math.random() - 0.5) * 0.85,
                    worldY + 0.95,
                    worldZ - 0.3 + (Math.random() - 0.5) * 0.35
                );
                buildingGroup.add(box);
                vfxParticles.push({
                    type: 'code_float',
                    mesh: box,
                    vy: 0.75 + Math.random() * 0.65,
                    life: 1.15
                });
            }
        }

        function spawnGreenStampVFX(worldX, worldY, worldZ, labelText = '✓ ĐÃ DUYỆT') {
            const c = document.createElement('canvas');
            c.width = 340; c.height = 128;
            const ctx = c.getContext('2d');
            ctx.fillStyle = 'rgba(6, 78, 59, 0.95)';
            ctx.fillRect(4, 4, 332, 120);
            ctx.strokeStyle = '#34d399';
            ctx.lineWidth = 8;
            ctx.strokeRect(8, 8, 324, 112);
            ctx.fillStyle = '#34d399';
            ctx.font = '900 23px Be Vietnam Pro, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(labelText, 170, 74);

            const stampMesh = new THREE.Mesh(
                new THREE.PlaneGeometry(1.65, 0.64),
                new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, side: THREE.DoubleSide })
            );
            stampMesh.position.set(worldX, worldY + 1.55, worldZ + 0.25);
            buildingGroup.add(stampMesh);

            vfxParticles.push({
                type: 'stamp',
                mesh: stampMesh,
                life: 2.3
            });
        }

        const elevatorSystem = {
            currentFloor: 1,
            cabinGroup: null,
            cabinDoorL: null,
            cabinDoorR: null,
            landingDoors: {},
            state: 'IDLE',
            queue: [],
            activeJob: null,
            doorOpen: 0,
            startY: 0,
            targetY: 0,
            progress: 0,
            duration: 1.5
        };

        function getFloorElevation(floorNum) {
            const fg = floorGroups[floorNum];
            return fg ? (fg.position.y + SLAB_THICK) : ((floorNum - 1) * (FLOOR_H + 0.16) + SLAB_THICK);
        }

        function buildRightGlassElevator() {
            const shaftGroup = new THREE.Group();
            const totalH = 5 * (FLOOR_H + 0.16);

            const glassMat = new THREE.MeshPhysicalMaterial({
                color: 0x2dd4bf,
                transparent: true,
                opacity: 0.22,
                roughness: 0.1,
                depthWrite: false
            });
            const frameMat = new THREE.MeshStandardMaterial({ color: 0x1c1917, metalness: 0.65, roughness: 0.3 });

            [-1.05, 1.05].forEach(ox => {
                const rail = new THREE.Mesh(new THREE.BoxGeometry(0.12, totalH, 0.12), frameMat);
                rail.position.set(SHAFT_CENTER_X + ox, totalH / 2, -0.95);
                shaftGroup.add(rail);
            });

            for (let f = 1; f <= 5; f++) {
                const fy = getFloorElevation(f);
                const doorZ = 2.3;

                const bridge = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.14, 1.6), glassMat);
                bridge.position.set(12.8, fy - 0.05, doorZ);
                addArchitecturalEdges(bridge, TIER_COLORS[f].int, 0.5);
                shaftGroup.add(bridge);

                const header = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.26, 0.14), frameMat);
                header.position.set(SHAFT_CENTER_X, fy + 2.55, doorZ - 1.0);

                const indMat = matGlow(0x334155, 0.3);
                const ind = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.12, 0.16), indMat);
                ind.position.set(SHAFT_CENTER_X, fy + 2.55, doorZ - 0.98);

                const doorW = 0.72;
                const doorH = 2.4;
                const doorL = new THREE.Mesh(new THREE.BoxGeometry(doorW, doorH, 0.04), glassMat);
                doorL.position.set(SHAFT_CENTER_X - doorW / 2, fy + doorH / 2, doorZ - 1.0);
                addArchitecturalEdges(doorL, 0x0d9488, 0.55);

                const doorR = new THREE.Mesh(new THREE.BoxGeometry(doorW, doorH, 0.04), glassMat);
                doorR.position.set(SHAFT_CENTER_X + doorW / 2, fy + doorH / 2, doorZ - 1.0);
                addArchitecturalEdges(doorR, 0x0d9488, 0.55);

                shaftGroup.add(header, ind, doorL, doorR);
                elevatorSystem.landingDoors[f] = {
                    left: doorL,
                    right: doorR,
                    baseLeftX: SHAFT_CENTER_X - doorW / 2,
                    baseRightX: SHAFT_CENTER_X + doorW / 2,
                    indMat
                };
            }

            const cabin = new THREE.Group();
            cabin.position.set(SHAFT_CENTER_X, getFloorElevation(1), 2.3);

            const floorMesh = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.1, 2.0), frameMat);
            floorMesh.position.y = 0.05;
            const roofMesh = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.12, 2.0), frameMat);
            roofMesh.position.y = 2.45;
            const neonRim = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.05, 2.04), matGlow(0xf59e0b, 0.7));
            neonRim.position.y = 2.38;

            const cBack = new THREE.Mesh(new THREE.BoxGeometry(1.94, 2.35, 0.05), glassMat);
            cBack.position.set(0, 1.25, -0.95);
            const cRight = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.35, 1.94), glassMat);
            cRight.position.set(0.95, 1.25, 0);

            const cabDoorL = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.3, 0.68), glassMat);
            cabDoorL.position.set(-0.96, 1.22, -0.34);
            addArchitecturalEdges(cabDoorL, 0xf59e0b, 0.65);

            const cabDoorR = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.3, 0.68), glassMat);
            cabDoorR.position.set(-0.96, 1.22, 0.34);
            addArchitecturalEdges(cabDoorR, 0xf59e0b, 0.65);

            cabin.add(floorMesh, roofMesh, neonRim, cBack, cRight, cabDoorL, cabDoorR);
            shaftGroup.add(cabin);

            elevatorSystem.cabinGroup = cabin;
            elevatorSystem.cabinDoorL = cabDoorL;
            elevatorSystem.cabinDoorR = cabDoorR;

            buildingGroup.add(shaftGroup);
        }

        function requestElevatorRide(staffCtrl, fromFloor, toFloor, onArrived) {
            elevatorSystem.queue.push({ staffCtrl, fromFloor, toFloor, onArrived });
        }

        function updateElevatorSystem(dt) {
            const sys = elevatorSystem;
            const badge = document.getElementById('elevator-status-badge');

            for (let f = 1; f <= 5; f++) {
                const ld = sys.landingDoors[f];
                const fy = getFloorElevation(f);
                const doorH = 2.4;
                ld.left.position.y = fy + doorH / 2;
                ld.right.position.y = fy + doorH / 2;
                const isThisFloorActive = sys.activeJob && (sys.activeJob.fromFloor === f || sys.activeJob.toFloor === f) && (sys.state.includes('BOARD') || sys.state.includes('EXIT'));
                ld.left.position.x = ld.baseLeftX - (isThisFloorActive ? sys.doorOpen * 0.55 : 0);
                ld.right.position.x = ld.baseRightX + (isThisFloorActive ? sys.doorOpen * 0.55 : 0);
            }

            sys.cabinDoorL.position.z = -0.34 - sys.doorOpen * 0.5;
            sys.cabinDoorR.position.z = 0.34 + sys.doorOpen * 0.5;

            if (sys.state === 'IDLE') {
                sys.cabinGroup.position.y = getFloorElevation(sys.currentFloor);
                if (sys.queue.length > 0) {
                    sys.activeJob = sys.queue.shift();
                    const job = sys.activeJob;
                    sys.landingDoors[job.fromFloor].indMat.color.setHex(0xf59e0b);
                    sys.landingDoors[job.fromFloor].indMat.emissive.setHex(0xf59e0b);

                    if (sys.currentFloor === job.fromFloor) {
                        sys.state = 'OPENING_BOARD';
                    } else {
                        sys.startY = getFloorElevation(sys.currentFloor);
                        sys.targetY = getFloorElevation(job.fromFloor);
                        sys.progress = 0;
                        sys.duration = Math.max(0.65, Math.abs(job.fromFloor - sys.currentFloor) * 0.35);
                        sys.state = 'MOVING_TO_CALL';
                    }
                } else {
                    badge.textContent = `Thang máy: T${sys.currentFloor} (Chờ)`;
                }
                return;
            }

            const job = sys.activeJob;
            if (!job) { sys.state = 'IDLE'; return; }

            if (sys.state === 'MOVING_TO_CALL') {
                badge.textContent = `Thang máy: Đón T${job.fromFloor}...`;
                sys.progress = Math.min(1, sys.progress + dt / sys.duration);
                const s = sys.progress * sys.progress * (3 - 2 * sys.progress);
                sys.cabinGroup.position.y = sys.startY + (sys.targetY - sys.startY) * s;
                if (sys.progress >= 1) {
                    sys.currentFloor = job.fromFloor;
                    sys.state = 'OPENING_BOARD';
                }
            } else if (sys.state === 'OPENING_BOARD') {
                badge.textContent = `Thang máy: Mở cửa T${job.fromFloor}`;
                sys.doorOpen = Math.min(1, sys.doorOpen + dt * 3.2);
                if (sys.doorOpen >= 1) {
                    sys.state = 'WAITING_BOARD';
                    job.staffCtrl.walkDirect(SHAFT_CENTER_X, 2.3, () => {
                        job.staffCtrl.root.rotation.y = -Math.PI / 2;
                        job.staffCtrl.inElevator = true;
                        sys.state = 'CLOSING_BOARD';
                    });
                }
            } else if (sys.state === 'WAITING_BOARD') {
                sys.cabinGroup.position.y = getFloorElevation(sys.currentFloor);
            } else if (sys.state === 'CLOSING_BOARD') {
                badge.textContent = `Thang máy: Chạy tới T${job.toFloor}...`;
                sys.doorOpen = Math.max(0, sys.doorOpen - dt * 3.2);
                if (sys.doorOpen <= 0) {
                    sys.landingDoors[job.fromFloor].indMat.color.setHex(0x334155);
                    sys.landingDoors[job.fromFloor].indMat.emissive.setHex(0x334155);
                    sys.startY = getFloorElevation(job.fromFloor);
                    sys.targetY = getFloorElevation(job.toFloor);
                    sys.progress = 0;
                    sys.duration = Math.max(0.75, Math.abs(job.toFloor - job.fromFloor) * 0.42);
                    sys.state = 'MOVING_TO_DEST';
                }
            } else if (sys.state === 'MOVING_TO_DEST') {
                badge.textContent = `Thang máy: Đang lên/xuống T${job.toFloor}`;
                sys.progress = Math.min(1, sys.progress + dt / sys.duration);
                const s = sys.progress * sys.progress * (3 - 2 * sys.progress);
                const curY = sys.startY + (sys.targetY - sys.startY) * s;
                sys.cabinGroup.position.y = curY;
                job.staffCtrl.root.position.y = curY;
                if (sys.progress >= 1) {
                    sys.currentFloor = job.toFloor;
                    job.staffCtrl.currentFloor = job.toFloor;
                    sys.landingDoors[job.toFloor].indMat.color.setHex(0x10b981);
                    sys.landingDoors[job.toFloor].indMat.emissive.setHex(0x10b981);
                    sys.state = 'OPENING_EXIT';
                }
            } else if (sys.state === 'OPENING_EXIT') {
                badge.textContent = `Thang máy: Mở cửa T${job.toFloor}`;
                sys.doorOpen = Math.min(1, sys.doorOpen + dt * 3.2);
                if (sys.doorOpen >= 1) {
                    sys.state = 'WAITING_EXIT';
                    job.staffCtrl.inElevator = false;
                    job.staffCtrl.walkDirect(11.2, 2.3, () => {
                        sys.state = 'CLOSING_EXIT';
                        if (job.onArrived) job.onArrived();
                    });
                }
            } else if (sys.state === 'WAITING_EXIT') {
                sys.cabinGroup.position.y = getFloorElevation(sys.currentFloor);
            } else if (sys.state === 'CLOSING_EXIT') {
                sys.doorOpen = Math.max(0, sys.doorOpen - dt * 3.2);
                if (sys.doorOpen <= 0) {
                    sys.landingDoors[job.toFloor].indMat.color.setHex(0x334155);
                    sys.landingDoors[job.toFloor].indMat.emissive.setHex(0x334155);
                    sys.activeJob = null;
                    sys.state = 'IDLE';
                }
            }
        }

        /**
         * ============================================================================
         * 9. XÂY DỰNG NHÂN VẬT 3D NAM RA NAM • NỮ RA NỮ RÕ RÀNG
         * ============================================================================
         */
        function buildArticulatedHumanMesh({
            gender = 'Nam',
            hairStyle = 'short',
            shirtColor = 0x0284c7,
            lowerColor = 0x0f172a,
            hairColor = 0x1c1917,
            tieColor = 0xf59e0b,
            ribbonColor = 0xfbbf24,
            isVipSuit = false
        }) {
            const isFemale = (gender === 'Nữ');
            const charRoot = new THREE.Group();

            const shirtMat = new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.42 });
            const lowerMat = new THREE.MeshStandardMaterial({ color: lowerColor, roughness: 0.62 });
            const skinMat = new THREE.MeshStandardMaterial({
                color: isFemale ? 0xffe4c4 : 0xf6c992,
                roughness: 0.52
            });
            const hairMat = new THREE.MeshStandardMaterial({ color: hairColor, roughness: 0.72 });
            const shoeMat = new THREE.MeshStandardMaterial({
                color: isFemale ? 0xbe123c : 0x1c1917,
                roughness: 0.35
            });

            const hipGroup = new THREE.Group();
            hipGroup.position.y = 0.62;
            charRoot.add(hipGroup);

            // --- CHÂN & GIÀY (Nữ mặc chân váy công sở + giày cao gót; Nam mặc quần âu ống đứng + giày tây) ---
            const legMat = isFemale ? skinMat : lowerMat;
            const thighThick = isFemale ? 0.105 : 0.135;
            const shinThick = isFemale ? 0.09 : 0.115;

            const leftThighPivot = new THREE.Group();
            leftThighPivot.position.set(isFemale ? -0.085 : -0.1, 0, 0);
            const leftThigh = new THREE.Mesh(new THREE.BoxGeometry(thighThick, 0.34, thighThick + 0.01), legMat);
            leftThigh.position.y = -0.17;
            const leftShinPivot = new THREE.Group();
            leftShinPivot.position.set(0, -0.34, 0);
            const leftShin = new THREE.Mesh(new THREE.BoxGeometry(shinThick, 0.31, shinThick + 0.01), legMat);
            leftShin.position.y = -0.155;
            const leftShoe = new THREE.Mesh(new THREE.BoxGeometry(shinThick + 0.015, 0.06, 0.18), shoeMat);
            leftShoe.position.set(0, -0.31, 0.03);
            leftShinPivot.add(leftShin, leftShoe);
            leftThighPivot.add(leftThigh, leftShinPivot);

            const rightThighPivot = new THREE.Group();
            rightThighPivot.position.set(isFemale ? 0.085 : 0.1, 0, 0);
            const rightThigh = new THREE.Mesh(new THREE.BoxGeometry(thighThick, 0.34, thighThick + 0.01), legMat);
            rightThigh.position.y = -0.17;
            const rightShinPivot = new THREE.Group();
            rightShinPivot.position.set(0, -0.34, 0);
            const rightShin = new THREE.Mesh(new THREE.BoxGeometry(shinThick, 0.31, shinThick + 0.01), legMat);
            rightShin.position.y = -0.155;
            const rightShoe = new THREE.Mesh(new THREE.BoxGeometry(shinThick + 0.015, 0.06, 0.18), shoeMat);
            rightShoe.position.set(0, -0.31, 0.03);
            rightShinPivot.add(rightShin, rightShoe);
            rightThighPivot.add(rightThigh, rightShinPivot);

            hipGroup.add(leftThighPivot, rightThighPivot);

            // Nếu là NỮ: Thêm chân váy công sở xòe nhẹ ngang đầu gối
            if (isFemale) {
                const skirt = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.155, 0.225, 0.34, 16),
                    lowerMat
                );
                skirt.position.set(0, -0.13, 0);
                hipGroup.add(skirt);

                const belt = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.152, 0.152, 0.045, 16),
                    new THREE.MeshStandardMaterial({ color: ribbonColor, roughness: 0.4 })
                );
                belt.position.set(0, 0.04, 0);
                hipGroup.add(belt);
            }

            // --- THÂN TRÊN (Nữ eo thon vai mềm; Nam vai rộng vạm vỡ + cà vạt) ---
            if (isFemale) {
                const torso = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.165, 0.145, 0.50, 14),
                    shirtMat
                );
                torso.scale.set(1.05, 1.0, 0.72);
                torso.position.y = 0.26;
                hipGroup.add(torso);

                // Cổ áo sơ mi / vest nữ chữ V thanh lịch
                const collar = new THREE.Mesh(
                    new THREE.BoxGeometry(0.13, 0.16, 0.03),
                    new THREE.MeshStandardMaterial({ color: 0xfffbeb, roughness: 0.5 })
                );
                collar.position.set(0, 0.42, 0.11);
                hipGroup.add(collar);
            } else {
                const torso = new THREE.Mesh(
                    new THREE.BoxGeometry(0.39, 0.53, 0.23),
                    shirtMat
                );
                torso.position.y = 0.265;
                hipGroup.add(torso);

                // Cà vạt nam nổi bật trên ngực
                const tie = new THREE.Mesh(
                    new THREE.BoxGeometry(0.065, 0.33, 0.03),
                    matGlow(isVipSuit ? 0xf59e0b : tieColor, 0.35)
                );
                tie.position.set(0, 0.29, 0.125);
                hipGroup.add(tie);
            }

            let vipCard = null;
            if (isVipSuit) {
                vipCard = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.13, 0.02), matGlow(0xfbbf24, 0.9));
                vipCard.position.set(-0.1, 0.34, 0.13);
                vipCard.visible = false;
                hipGroup.add(vipCard);
            }

            // --- ĐẦU, KHUÔN MẶT & KIỂU TÓC ĐẶC TRƯNG NAM / NỮ ---
            const headPivot = new THREE.Group();
            headPivot.position.set(0, 0.52, 0);

            const head = new THREE.Mesh(new THREE.SphereGeometry(isFemale ? 0.158 : 0.168, 18, 18), skinMat);
            head.position.y = 0.165;
            headPivot.add(head);

            // Đôi mắt & biểu cảm khuôn mặt
            const eyeMat = new THREE.MeshBasicMaterial({ color: 0x1c1917 });
            [-0.055, 0.055].forEach(ex => {
                const eye = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 8), eyeMat);
                eye.position.set(ex, 0.175, isFemale ? 0.145 : 0.155);
                headPivot.add(eye);
            });

            if (isFemale) {
                // Má hồng & môi xinh cho nhân vật Nữ
                const blushMat = new THREE.MeshBasicMaterial({ color: 0xfb7185 });
                [-0.085, 0.085].forEach(bx => {
                    const blush = new THREE.Mesh(new THREE.CircleGeometry(0.024, 10), blushMat);
                    blush.position.set(bx, 0.145, 0.142);
                    headPivot.add(blush);
                });
                const lips = new THREE.Mesh(
                    new THREE.BoxGeometry(0.045, 0.014, 0.015),
                    new THREE.MeshBasicMaterial({ color: 0xe11d48 })
                );
                lips.position.set(0, 0.115, 0.152);
                headPivot.add(lips);

                // Mái tóc ôm trán + chỏm tóc
                const capHair = new THREE.Mesh(
                    new THREE.SphereGeometry(0.168, 18, 18, 0, Math.PI * 2, 0, Math.PI * 0.58),
                    hairMat
                );
                capHair.position.y = 0.175;
                headPivot.add(capHair);

                if (hairStyle === 'ponytail') {
                    // Tóc buộc đuôi ngựa cao năng động kèm nơ cài tóc
                    const ribbon = new THREE.Mesh(
                        new THREE.BoxGeometry(0.11, 0.05, 0.05),
                        matGlow(ribbonColor, 0.35)
                    );
                    ribbon.position.set(0, 0.24, -0.15);

                    const ponytail = new THREE.Mesh(
                        new THREE.CylinderGeometry(0.045, 0.075, 0.34, 12),
                        hairMat
                    );
                    ponytail.position.set(0, 0.08, -0.19);
                    ponytail.rotation.x = 0.28;
                    headPivot.add(ribbon, ponytail);
                } else {
                    // Tóc dài buông suôn ngang lưng + 2 lọn tóc mai
                    const backLongHair = new THREE.Mesh(
                        new THREE.BoxGeometry(0.28, 0.42, 0.11),
                        hairMat
                    );
                    backLongHair.position.set(0, 0.02, -0.12);

                    [-0.145, 0.145].forEach(sx => {
                        const sideLock = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.28, 0.09), hairMat);
                        sideLock.position.set(sx, 0.08, 0.02);
                        headPivot.add(sideLock);
                    });
                    headPivot.add(backLongHair);
                }
            } else {
                // Tóc ngắn nam tính vuốt gọn + tóc mai
                const maleHair = new THREE.Mesh(
                    new THREE.SphereGeometry(0.175, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.52),
                    hairMat
                );
                maleHair.position.y = 0.175;
                const pompadour = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.06, 0.16), hairMat);
                pompadour.position.set(0, 0.32, 0.04);
                headPivot.add(maleHair, pompadour);
            }

            hipGroup.add(headPivot);

            // --- HAI CÁNH TAY ---
            const armOffsetX = isFemale ? 0.205 : 0.255;
            const armThick = isFemale ? 0.088 : 0.115;

            const leftArmPivot = new THREE.Group();
            leftArmPivot.position.set(-armOffsetX, 0.47, 0);
            const leftUpper = new THREE.Mesh(new THREE.BoxGeometry(armThick, 0.23, armThick), shirtMat);
            leftUpper.position.y = -0.115;
            const leftForearmPivot = new THREE.Group();
            leftForearmPivot.position.set(0, -0.23, 0);
            const leftFore = new THREE.Mesh(new THREE.BoxGeometry(armThick * 0.86, 0.21, armThick * 0.86), skinMat);
            leftFore.position.y = -0.105;
            leftForearmPivot.add(leftFore);
            leftArmPivot.add(leftUpper, leftForearmPivot);

            const rightArmPivot = new THREE.Group();
            rightArmPivot.position.set(armOffsetX, 0.47, 0);
            const rightUpper = new THREE.Mesh(new THREE.BoxGeometry(armThick, 0.23, armThick), shirtMat);
            rightUpper.position.y = -0.115;
            const rightForearmPivot = new THREE.Group();
            rightForearmPivot.position.set(0, -0.23, 0);
            const rightFore = new THREE.Mesh(new THREE.BoxGeometry(armThick * 0.86, 0.21, armThick * 0.86), skinMat);
            rightFore.position.y = -0.105;
            rightForearmPivot.add(rightFore);
            rightArmPivot.add(rightUpper, rightForearmPivot);

            hipGroup.add(leftArmPivot, rightArmPivot);

            if (isVipSuit) {
                const briefcase = new THREE.Mesh(
                    new THREE.BoxGeometry(0.08, 0.26, 0.34),
                    new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.35, metalness: 0.35 })
                );
                briefcase.position.set(0, -0.24, 0.04);
                addArchitecturalEdges(briefcase, 0xfbbf24, 0.6);
                rightForearmPivot.add(briefcase);
            }

            const tabletMesh = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.03, 0.36), createMonitorMaterial('shift_gps'));
            tabletMesh.position.set(0, -0.21, 0.14);
            tabletMesh.visible = false;
            leftForearmPivot.add(tabletMesh);

            const activeRing = new THREE.Mesh(
                new THREE.RingGeometry(0.32, 0.45, 24),
                new THREE.MeshBasicMaterial({ color: isVipSuit ? 0xfbbf24 : 0x2dd4bf, side: THREE.DoubleSide })
            );
            activeRing.rotation.x = -Math.PI / 2;
            activeRing.position.y = 0.025;
            activeRing.visible = isVipSuit;
            charRoot.add(activeRing);

            return {
                charRoot, hipGroup, headPivot,
                leftArmPivot, leftForearmPivot, rightArmPivot, rightForearmPivot,
                leftThighPivot, rightThighPivot, leftShinPivot, rightShinPivot,
                tabletMesh, activeRing, vipCard
            };
        }

        function createArticulatedStaff() {
            const labelsContainer = document.getElementById('labels-container');

            STAFF_PROFILES.forEach((profile, index) => {
                const rig = buildArticulatedHumanMesh({
                    gender: profile.gender,
                    hairStyle: profile.hairStyle,
                    shirtColor: profile.shirtColor,
                    lowerColor: profile.gender === 'Nữ' ? profile.skirtColor : profile.pantsColor,
                    hairColor: profile.hairColor || 0x1c1917,
                    tieColor: profile.tieColor || 0xf59e0b,
                    ribbonColor: profile.ribbonColor || 0xfbbf24,
                    isVipSuit: false
                });
                rig.charRoot.position.set(profile.homePos.x, getFloorElevation(profile.floor), profile.homePos.z);
                rig.charRoot.rotation.y = profile.homeRot || 0;
                buildingGroup.add(rig.charRoot);

                const genderIcon = profile.gender === 'Nữ' ? '♀' : '♂';
                const bubble = document.createElement('div');
                bubble.className = 'staff-bubble';
                bubble.innerHTML = `
                    <div class="staff-bubble-header">
                        <span>${genderIcon} ${profile.name}</span>
                        <span>T${profile.floor}</span>
                    </div>
                    <div class="staff-bubble-text">${profile.defaultAction}</div>
                    <div class="staff-progress-track"><div class="staff-progress-fill"></div></div>
                `;
                bubble.addEventListener('click', (e) => {
                    e.stopPropagation();
                    selectStaffMember(profile.id);
                });
                labelsContainer.appendChild(bubble);

                staffControllers[profile.id] = {
                    profile,
                    isVip: false,
                    root: rig.charRoot,
                    hipGroup: rig.hipGroup,
                    headPivot: rig.headPivot,
                    leftArmPivot: rig.leftArmPivot,
                    leftForearmPivot: rig.leftForearmPivot,
                    rightArmPivot: rig.rightArmPivot,
                    rightForearmPivot: rig.rightForearmPivot,
                    leftThighPivot: rig.leftThighPivot,
                    rightThighPivot: rig.rightThighPivot,
                    leftShinPivot: rig.leftShinPivot,
                    rightShinPivot: rig.rightShinPivot,
                    tabletMesh: rig.tabletMesh,
                    activeRing: rig.activeRing,
                    bubble,
                    currentFloor: profile.floor,
                    inElevator: false,
                    isSitting: false,
                    isCheckedOut: false,
                    currentAnim: 'idle',
                    waypoints: [],
                    onArrive: null,
                    taskStartTime: 0,
                    taskDuration: 0,
                    ambientTimer: 1.5 + index * 0.95,
                    ambientStage: 0,
                    codeBurstCooldown: 0,
                    phase: index * 0.85,
                    setActionBubble(text, mode = '', durationMs = 0) {
                        bubble.querySelector('.staff-bubble-header span:last-child').textContent = `T${this.currentFloor}`;
                        bubble.querySelector('.staff-bubble-text').textContent = text;
                        bubble.classList.remove('active-task', 'alert-task', 'checkout-task');
                        rig.activeRing.visible = false;

                        if (mode) {
                            bubble.classList.add(mode);
                            rig.activeRing.visible = true;
                            const ringCol = mode === 'alert-task' ? 0xf59e0b : (mode === 'checkout-task' ? 0xfb923c : 0x2dd4bf);
                            rig.activeRing.material.color.setHex(ringCol);
                        }
                        if (durationMs > 0) {
                            this.taskStartTime = performance.now();
                            this.taskDuration = durationMs;
                        } else {
                            this.taskDuration = 0;
                            bubble.querySelector('.staff-progress-fill').style.width = '0%';
                        }
                    },
                    walkViaCorridor(targetX, targetZ, cb) {
                        this.isSitting = false;
                        this.waypoints = [
                            { x: this.root.position.x, z: 2.3 },
                            { x: targetX, z: 2.3 },
                            { x: targetX, z: targetZ }
                        ];
                        this.onArrive = cb || null;
                    },
                    walkDirect(targetX, targetZ, cb) {
                        this.isSitting = false;
                        this.waypoints = [{ x: targetX, z: targetZ }];
                        this.onArrive = cb || null;
                    }
                };
            });
        }

        function createVipCarAndGuestActor() {
            vipCarGroup = new THREE.Group();
            const blackBodyMat = new THREE.MeshStandardMaterial({ color: 0x090d16, roughness: 0.22, metalness: 0.72 });
            const tintedGlassMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.15, metalness: 0.8 });
            const goldTrimMat = matGlow(0xfbbf24, 0.65);

            const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.52, 1.24), blackBodyMat);
            chassis.position.y = 0.36;
            addArchitecturalEdges(chassis, 0xfbbf24, 0.55);

            const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.44, 1.08), tintedGlassMat);
            cabin.position.set(-0.12, 0.82, 0);
            addArchitecturalEdges(cabin, 0x38bdf8, 0.4);

            const roofSign = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.14, 0.26), goldTrimMat);
            roofSign.position.set(-0.12, 1.1, 0);

            const headL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 0.96), matGlow(0xfef08a, 0.95));
            headL.position.set(1.38, 0.38, 0);

            const wheelGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.16, 14);
            wheelGeo.rotateX(Math.PI / 2);
            const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.8 });
            [[-0.85, 0.62], [0.85, 0.62], [-0.85, -0.62], [0.85, -0.62]].forEach(([wx, wz]) => {
                const w = new THREE.Mesh(wheelGeo, wheelMat);
                w.position.set(wx, 0.22, wz);
                vipCarGroup.add(w);
            });

            vipCarGroup.add(chassis, cabin, roofSign, headL);
            vipCarGroup.position.set(35, -0.42, 11.9);
            vipCarGroup.rotation.y = Math.PI;
            vipCarGroup.visible = false;
            scene.add(vipCarGroup);

            const rig = buildArticulatedHumanMesh({
                gender: 'Nam',
                hairStyle: 'short',
                shirtColor: 0x18181b,
                lowerColor: 0x090d16,
                tieColor: 0xf59e0b,
                isVipSuit: true
            });
            rig.charRoot.position.set(-8.0, -0.32, 10.5);
            rig.charRoot.visible = false;
            buildingGroup.add(rig.charRoot);

            const labelsContainer = document.getElementById('labels-container');
            const bubble = document.createElement('div');
            bubble.className = 'staff-bubble vip-bubble';
            bubble.style.display = 'none';
            bubble.innerHTML = `
                <div class="staff-bubble-header">
                    <span>★ CEO Khách VIP</span>
                    <span>Sảnh T1</span>
                </div>
                <div class="staff-bubble-text">Đang tiến vào công ty...</div>
                <div class="staff-progress-track"><div class="staff-progress-fill" style="width: 100%"></div></div>
            `;
            labelsContainer.appendChild(bubble);

            vipGuestCtrl = {
                isVip: true,
                root: rig.charRoot,
                hipGroup: rig.hipGroup,
                headPivot: rig.headPivot,
                leftArmPivot: rig.leftArmPivot,
                leftForearmPivot: rig.leftForearmPivot,
                rightArmPivot: rig.rightArmPivot,
                rightForearmPivot: rig.rightForearmPivot,
                leftThighPivot: rig.leftThighPivot,
                rightThighPivot: rig.rightThighPivot,
                leftShinPivot: rig.leftShinPivot,
                rightShinPivot: rig.rightShinPivot,
                tabletMesh: rig.tabletMesh,
                activeRing: rig.activeRing,
                vipCard: rig.vipCard,
                bubble,
                currentFloor: 1,
                inElevator: false,
                isSitting: false,
                currentAnim: 'idle',
                waypoints: [],
                onArrive: null,
                phase: 0.4,
                setVipBubble(headerName, floorTag, text) {
                    bubble.querySelector('.staff-bubble-header span:first-child').textContent = `★ ${headerName}`;
                    bubble.querySelector('.staff-bubble-header span:last-child').textContent = floorTag;
                    bubble.querySelector('.staff-bubble-text').textContent = text;
                },
                walkViaCorridor(targetX, targetZ, cb) {
                    this.isSitting = false;
                    this.waypoints = [
                        { x: this.root.position.x, z: 2.3 },
                        { x: targetX, z: 2.3 },
                        { x: targetX, z: targetZ }
                    ];
                    this.onArrive = cb || null;
                },
                walkDirect(targetX, targetZ, cb) {
                    this.isSitting = false;
                    this.waypoints = [{ x: targetX, z: targetZ }];
                    this.onArrive = cb || null;
                }
            };
        }

        /**
         * ============================================================================
         * 10. QUY TRÌNH TAN LÀM (XẾP HÀNG CHẤM CÔNG FACEID RA VỀ) & CHẤM CÔNG LẠI
         * ============================================================================
         */
        function startEndOfDayCheckoutFlow() {
            if (simulationMode === 'VIP_FLOW') stopVipWorkflowAndReset();
            if (selectedRoomId !== null) exitRoomInspection();
            setFloorFilter('all');

            simulationMode = 'CHECKOUT_FLOW';
            activeIncident = null;
            document.getElementById('incident-tracker').classList.add('hidden');
            document.getElementById('vip-workflow-panel').classList.add('hidden');

            const panel = document.getElementById('checkout-tracker-panel');
            panel.classList.remove('hidden');
            document.getElementById('checkout-status-text').textContent = '17:30 • Nhân viên các tầng đang xuống T1 xếp hàng FaceID...';
            document.getElementById('checkout-count-badge').textContent = '0/10 Đã về';
            document.getElementById('checkout-progress-bar').style.width = '0%';
            document.getElementById('checkout-log-list').innerHTML = '';

            document.getElementById('sim-mode-indicator').textContent = '● Chế Độ Tan Làm (17:30): Xếp Hàng Chấm Công FaceID Ra Về';
            document.getElementById('sim-mode-indicator').className = 'text-[9.5px] sm:text-[10.5px] font-bold tracking-wide text-orange-300';

            const allStaff = Object.values(staffControllers);
            checkoutState = {
                total: allStaff.length,
                checkedOutCount: 0,
                queue: [],
                processing: false
            };

            // Tọa độ hàng chờ trước cổng FaceID P102 (X từ -3.2 lùi dần sang trái)
            const enqueueForGate = (st) => {
                if (simulationMode !== 'CHECKOUT_FLOW' || !checkoutState) return;
                const slotIdx = checkoutState.queue.length;
                const queueX = -2.4 - slotIdx * 0.72;
                const queueZ = 1.15;
                st.setActionBubble(`Xếp hàng chờ check-out (#${slotIdx + 1})`, 'checkout-task', 0);
                st.walkViaCorridor(queueX, queueZ, () => {
                    st.root.rotation.y = Math.PI / 2;
                    checkoutState.queue.push(st);
                    processNextInCheckoutQueue();
                });
            };

            // Nhân viên Tầng 1 ra xếp hàng trước; nhân viên Tầng 2-5 đi thang máy xuống T1 theo lượt
            const t1Staff = allStaff.filter(s => s.currentFloor === 1);
            const upperStaff = allStaff.filter(s => s.currentFloor > 1);

            t1Staff.forEach((st, idx) => {
                setTimeout(() => enqueueForGate(st), idx * 350);
            });

            upperStaff.forEach((st, idx) => {
                setTimeout(() => {
                    if (simulationMode !== 'CHECKOUT_FLOW') return;
                    st.setActionBubble('Thu dọn bàn & gọi thang máy xuống T1...', 'checkout-task', 0);
                    st.walkViaCorridor(11.6, 2.3, () => {
                        requestElevatorRide(st, st.currentFloor, 1, () => {
                            enqueueForGate(st);
                        });
                    });
                }, idx * 550);
            });
        }

        function processNextInCheckoutQueue() {
            if (simulationMode !== 'CHECKOUT_FLOW' || !checkoutState) return;
            if (checkoutState.processing || checkoutState.queue.length === 0) return;

            checkoutState.processing = true;
            const st = checkoutState.queue.shift();
            activeActorStaffId = st.profile.id;

            // Dồn hàng chờ phía sau tiến lên
            checkoutState.queue.forEach((waiter, idx) => {
                waiter.walkDirect(-2.4 - idx * 0.72, 1.15);
            });

            st.setActionBubble('Đang quét FaceID check-out tan làm...', 'checkout-task', 1200);
            st.walkDirect(-1.05, 0.9, () => {
                st.root.rotation.y = Math.PI;
                st.currentAnim = 'faceid';

                const gate = interactiveDevices.faceidGate;
                if (gate) {
                    gate.archMat.color.setHex(0xf97316);
                    gate.archMat.emissive.setHex(0xf97316);
                    gate.flap.rotation.y = Math.PI / 2;
                    gate.laser.visible = true;
                    gate.laser.material.color.setHex(0x22c55e);
                    gate.faceScreen.material = createMonitorMaterial('faceid_checkout');
                }
                spawnFiberDataPulse(1, 2, 0xf97316);

                setTimeout(() => {
                    if (gate) {
                        gate.laser.visible = false;
                        gate.flap.rotation.y = 0;
                        gate.archMat.color.setHex(0x0d9488);
                        gate.archMat.emissive.setHex(0x0d9488);
                        gate.faceScreen.material = createMonitorMaterial('faceid');
                    }

                    st.currentAnim = 'idle';
                    st.isCheckedOut = true;
                    st.setActionBubble('✓ Đã check-out 17:32 • Ra về!', 'active-task', 0);

                    // Cập nhật bảng công & log tan làm
                    checkoutState.checkedOutCount += 1;
                    const pct = Math.round((checkoutState.checkedOutCount / checkoutState.total) * 100);
                    document.getElementById('checkout-count-badge').textContent = `${checkoutState.checkedOutCount}/${checkoutState.total} Đã về`;
                    document.getElementById('checkout-progress-bar').style.width = `${pct}%`;

                    const logList = document.getElementById('checkout-log-list');
                    const item = document.createElement('div');
                    item.className = 'px-2 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-800 dark:text-emerald-200 font-semibold flex items-center justify-between';
                    item.innerHTML = `<span>✓ ${st.profile.name} (${st.profile.gender})</span><span class="font-mono-tech text-[9.5px]">17:3${checkoutState.checkedOutCount % 9} • Đủ công</span>`;
                    logList.prepend(item);

                    // Bước ra khỏi cổng sảnh chính và rời đi
                    st.walkDirect(-8.0, 2.5, () => {
                        st.walkDirect(-8.0, 9.2, () => {
                            st.root.visible = false;
                            st.bubble.style.display = 'none';
                        });
                    });

                    checkoutState.processing = false;
                    if (checkoutState.checkedOutCount >= checkoutState.total) {
                        document.getElementById('checkout-status-text').textContent = '✓ Toàn bộ 10/10 nhân sự đã chấm công ra về an toàn!';
                        spawnGreenStampVFX(-1.0, getFloorElevation(1), 0.5, '✓ CHỐT CA TAN LÀM 10/10');
                    } else {
                        processNextInCheckoutQueue();
                    }
                }, 1150);
            });
        }

        // Gọi 1 nhân viên bất kỳ ra cổng FaceID P102 chấm công bổ sung (+0.5 công & tự động tính lại lương)
        function triggerStaffReCheckIn(staffId) {
            const st = staffControllers[staffId];
            if (!st) return;

            if (selectedRoomId !== null) exitRoomInspection();
            setFloorFilter('all');

            st.root.visible = true;
            st.isCheckedOut = false;
            simulationMode = 'RECHECKIN_FLOW';
            activeActorStaffId = staffId;

            document.getElementById('sim-mode-indicator').textContent = `● Điều Động Chấm Công Lại: ${st.profile.name} → Cổng FaceID P102`;

            const goToGateAndScan = () => {
                st.setActionBubble('Đang ra cổng P102 chấm công bổ sung...', 'alert-task', 2200);
                st.walkViaCorridor(-1.05, 0.9, () => {
                    st.root.rotation.y = Math.PI;
                    st.currentAnim = 'faceid';
                    st.setActionBubble('✓ Quét FaceID thành công (+0.5 công)!', 'active-task', 2200);

                    const gate = interactiveDevices.faceidGate;
                    if (gate) {
                        gate.archMat.color.setHex(0x22c55e);
                        gate.archMat.emissive.setHex(0x22c55e);
                        gate.flap.rotation.y = Math.PI / 2;
                        gate.laser.visible = true;
                        gate.laser.material.color.setHex(0x22c55e);
                        gate.faceScreen.material = createMonitorMaterial('faceid_ok');
                    }

                    // Bắn luồng dữ liệu từ P102 (T1) -> P201 (T2) -> P401 (T4) tính lại lương
                    spawnFiberDataPulse(1, 2, 0x22c55e);
                    setTimeout(() => spawnFiberDataPulse(2, 4, 0xfbbf24), 450);
                    spawnGreenStampVFX(-1.05, getFloorElevation(1), 0.6, '✓ +0.5 CÔNG ĐÃ CẬP NHẬT');

                    // Cập nhật dữ liệu công & lương của nhân viên
                    const p = st.profile;
                    p.daysWorked = Math.min(p.standardDays, Number((p.daysWorked + 0.5).toFixed(1)));
                    p.attendanceStatus = 'Đã chấm bổ sung (Hợp lệ)';
                    p.attendanceIssue = false;

                    renderPayrollTable();
                    populateLeftPanels();
                    if (selectedStaffId === staffId) updateActiveStaffCardData(p);

                    setTimeout(() => {
                        if (gate) {
                            gate.laser.visible = false;
                            gate.flap.rotation.y = 0;
                            gate.archMat.color.setHex(0x0d9488);
                            gate.archMat.emissive.setHex(0x0d9488);
                            gate.faceScreen.material = createMonitorMaterial('faceid');
                        }
                        st.currentAnim = 'idle';
                        // Quay trở lại tầng làm việc ban đầu
                        if (p.floor > 1) {
                            st.setActionBubble(`Lên lại Tầng ${p.floor} làm việc...`, 'active-task', 0);
                            st.walkViaCorridor(11.6, 2.3, () => {
                                requestElevatorRide(st, 1, p.floor, () => {
                                    st.walkViaCorridor(p.homePos.x, p.homePos.z, () => {
                                        st.root.rotation.y = p.homeRot || 0;
                                        st.setActionBubble(p.defaultAction, '', 0);
                                        simulationMode = 'AMBIENT';
                                        document.getElementById('sim-mode-indicator').textContent = '● Phố Việt Nam • Trà Đá Bà Ba & Văn Phòng AI HR (5 Nam • 5 Nữ)';
                                    });
                                });
                            });
                        } else {
                            st.walkViaCorridor(p.homePos.x, p.homePos.z, () => {
                                st.root.rotation.y = p.homeRot || 0;
                                st.setActionBubble(p.defaultAction, '', 0);
                                simulationMode = 'AMBIENT';
                                document.getElementById('sim-mode-indicator').textContent = '● Phố Việt Nam • Trà Đá Bà Ba & Văn Phòng AI HR (5 Nam • 5 Nữ)';
                            });
                        }
                    }, 2100);
                });
            };

            if (st.currentFloor > 1) {
                st.setActionBubble('Xuống thang máy tới P102 chấm công lại...', 'alert-task', 0);
                st.walkViaCorridor(11.6, 2.3, () => {
                    requestElevatorRide(st, st.currentFloor, 1, goToGateAndScan);
                });
            } else {
                goToGateAndScan();
            }
        }

        /**
         * ============================================================================
         * 11. BẢNG QUẢN LÝ CÔNG, LƯƠNG & CHẤM CÔNG LẠI (MODAL TƯƠNG TÁC)
         * ============================================================================
         */
        function renderPayrollTable() {
            const tbody = document.getElementById('payroll-table-body');
            if (!tbody) return;
            tbody.innerHTML = '';

            let totalNetAll = 0;
            let missingCount = 0;

            STAFF_PROFILES.forEach(p => {
                const pay = calculateStaffPayroll(p);
                totalNetAll += pay.net;
                if (p.attendanceIssue) missingCount++;

                const tr = document.createElement('tr');
                tr.className = 'hover:bg-amber-500/10 transition';
                const genderBadge = p.gender === 'Nữ'
                    ? '<span class="px-1.5 py-0.5 rounded bg-pink-500/20 text-pink-800 dark:text-pink-300 text-[9px] font-bold">♀ Nữ</span>'
                    : '<span class="px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-800 dark:text-sky-300 text-[9px] font-bold">♂ Nam</span>';

                const statusHtml = p.attendanceIssue
                    ? `<span class="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-800 dark:text-amber-300 border border-amber-500/40 text-[10px] font-bold">⚠ ${p.attendanceStatus}</span>`
                    : `<span class="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-500/40 text-[10px] font-bold">✓ ${p.attendanceStatus}</span>`;

                tr.innerHTML = `
                    <td class="py-2 px-2">
                        <div class="flex items-center gap-1.5">
                            <span class="font-mono-tech text-[10px] opacity-70">${p.code}</span>
                            <span class="font-extrabold">${p.name}</span>
                            ${genderBadge}
                        </div>
                        <div class="text-[10px] opacity-75">${p.role}</div>
                    </td>
                    <td class="py-2 px-2 font-mono-tech font-bold text-teal-800 dark:text-teal-300">T${p.floor} • ${p.roomId.toUpperCase()}</td>
                    <td class="py-2 px-2 text-center font-mono-tech font-extrabold ${p.daysWorked < p.standardDays ? 'text-amber-600' : 'text-emerald-700 dark:text-emerald-300'}">${p.daysWorked}/${p.standardDays}</td>
                    <td class="py-2 px-2 text-center font-mono-tech">${p.otHours}h</td>
                    <td class="py-2 px-2 text-right font-mono-tech">${formatVND(pay.proratedBase)}</td>
                    <td class="py-2 px-2 text-right font-mono-tech text-teal-700 dark:text-teal-300">+${formatVND(pay.allowanceAndOt)}</td>
                    <td class="py-2 px-2 text-right font-mono-tech text-rose-700 dark:text-rose-300">-${formatVND(pay.deductions)}</td>
                    <td class="py-2 px-2 text-right font-mono-tech font-black text-emerald-800 dark:text-emerald-300">${formatVND(pay.net)}</td>
                    <td class="py-2 px-2">${statusHtml}</td>
                    <td class="py-2 px-2 text-center">
                        <button class="recheckin-row-btn px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-[10px] shadow transition">
                            Chấm Công Lại
                        </button>
                    </td>
                `;

                tr.querySelector('.recheckin-row-btn').addEventListener('click', () => {
                    document.getElementById('payroll-modal').classList.add('hidden');
                    triggerStaffReCheckIn(p.id);
                });

                tbody.appendChild(tr);
            });

            document.getElementById('modal-stat-missing').textContent = `${missingCount} Nhân viên`;
            document.getElementById('modal-stat-total-net').textContent = formatVND(totalNetAll);
        }

        /**
         * ============================================================================
         * 12. CHẾ ĐỘ THUYẾT TRÌNH TỰ ĐỘNG (AUTO TOUR 6 ĐIỂM NHẤN)
         * ============================================================================
         */
        const AUTO_TOUR_STOPS = [
            {
                title: '1. Tổng Quan Đô Thị Việt Nam & Tòa Nhà AI HR Hub 5 Tầng',
                script: 'Chào mừng Quý vị đến với mô hình 3D Tòa nhà Văn phòng Thông minh AI HR Agent Hub 5 Tầng • 15 Phòng Ban, đặt trong không gian phố phường Việt Nam sinh động với hàng cây phượng vĩ, dòng xe cộ và quán trà đá vỉa hè Bà Ba.',
                camPos: new THREE.Vector3(-1.5, 17.5, 44.5),
                lookAt: new THREE.Vector3(-1.0, 8.8, 2.5),
                action: null
            },
            {
                title: '2. Tầng 1 • Sảnh Lễ Tân VIP, Cổng FaceID AI & Kiosk 24/7',
                script: 'Tại Tầng 1 (P101–P103): Lễ tân Lan đón tiếp khách doanh nghiệp; Cổng FaceID AI Liveness 3D nhận diện khuôn mặt chỉ trong 0.25 giây, tự động mở thanh chắn 90° và đồng bộ dữ liệu lên trục cáp quang bên trái.',
                camPos: new THREE.Vector3(0.5, 4.8, 13.5),
                lookAt: new THREE.Vector3(0.0, 1.5, 0.0),
                action: () => executeIncidentAction('duchuy', 'inc1_step4')
            },
            {
                title: '3. Tầng 2 • Đồng Bộ Dữ Liệu Công GPS, Ca Kíp & Tăng Ca OT',
                script: 'Tầng 2 (P201–P203) tiếp nhận log chấm công thời gian thực từ cổng FaceID và định vị GPS, tự động đối chiếu đơn nghỉ phép năm và giờ tăng ca OT 150%, 200%, 300% theo đúng quy định Bộ luật Lao động.',
                camPos: new THREE.Vector3(-1.0, 8.8, 13.5),
                lookAt: new THREE.Vector3(-1.0, 5.5, 0.0),
                action: () => executeIncidentAction('tuananh', 'inc2_step3')
            },
            {
                title: '4. Tầng 3 • Bộ Não AI Orchestrator & Kho Tri Thức Luật RAG',
                script: 'Tầng 3 (P301–P303) là trái tim trí tuệ nhân tạo với quả cầu Hologram điều phối đa tác tử và các trụ pha lê Vector DB lưu trữ toàn bộ Luật Lao động, Luật BHXH, giúp giải đáp chính sách chính xác 99.9% trong 0.8 giây.',
                camPos: new THREE.Vector3(0.0, 12.8, 13.0),
                lookAt: new THREE.Vector3(0.0, 9.6, 0.0),
                action: () => executeIncidentAction('hoangnam', 'inc3_step2')
            },
            {
                title: '5. Tầng 4 • Động Cơ Tính Lương Tự Động, Thuế TNCN & BHXH',
                script: 'Tại Tầng 4 (P401–P403), Trưởng phòng Minh Anh và Ngọc Mai vận hành Động cơ C&B tự động tính lương Gross/Net, khấu trừ BHXH 10.5%, Thuế TNCN 7 bậc và đóng dấu mộc xanh xuất phiếu lương điện tử e-Payslip.',
                camPos: new THREE.Vector3(-2.0, 16.8, 13.5),
                lookAt: new THREE.Vector3(-2.0, 13.8, 0.0),
                action: () => executeIncidentAction('minhanh', 'inc2_step4')
            },
            {
                title: '6. Tầng 5 • Bảo Mật AES-256, Phân Tích HR BI & Điều Hành CEO',
                script: 'Tầng 5 (P501–P503) kết nối hạ tầng Cloud ngân hàng chi lương qua khiên bảo mật AES-256, trực quan hóa biểu đồ HR BI 3D cho chuyên gia Khánh Linh và Giám đốc Minh ra quyết định chiến lược tức thì.',
                camPos: new THREE.Vector3(1.5, 20.8, 14.0),
                lookAt: new THREE.Vector3(1.0, 17.8, 0.0),
                action: () => executeIncidentAction('minh', 'inc4_step4')
            }
        ];

        function startAutoTour() {
            if (simulationMode === 'VIP_FLOW') stopVipWorkflowAndReset();
            if (selectedRoomId !== null) exitRoomInspection();
            setFloorFilter('all');

            autoTourState = { idx: 0, timer: 9.0 };
            document.getElementById('autotour-caption-panel').classList.remove('hidden');
            applyAutoTourStop(0);
        }

        function applyAutoTourStop(idx) {
            if (!autoTourState) return;
            if (idx >= AUTO_TOUR_STOPS.length) {
                stopAutoTour();
                return;
            }
            autoTourState.idx = idx;
            autoTourState.timer = 9.5;
            const stop = AUTO_TOUR_STOPS[idx];

            document.getElementById('autotour-step-badge').textContent = `Điểm Nhấn ${idx + 1}/${AUTO_TOUR_STOPS.length}`;
            document.getElementById('autotour-title').textContent = stop.title;
            document.getElementById('autotour-script').textContent = stop.script;

            targetCamPos.copy(stop.camPos);
            targetLookAt.copy(stop.lookAt);
            camAnimActive = true;

            if (stop.action) stop.action();
        }

        function stopAutoTour() {
            autoTourState = null;
            document.getElementById('autotour-caption-panel').classList.add('hidden');
            targetCamPos.copy(defaultCamPos);
            targetLookAt.copy(defaultTarget);
            camAnimActive = true;
        }

        /**
         * ============================================================================
         * 13. QUY TRÌNH ĐÓN KHÁCH DOANH NGHIỆP (VIP) 7 BƯỚC
         * ============================================================================
         */
        const VIP_WORKFLOW_STEPS_DEF = [
            { title: 'Bước 1 • Sảnh Lễ Tân T1 (P101)', desc: 'Xe VIP dừng tại làn đón khách; CEO bước vào sảnh P101, Lễ tân Lan chào đón & cấp thẻ VIP phát sáng.' },
            { title: 'Bước 2 • Trải Nghiệm FaceID & Kiosk T1 (P102-P103)', desc: 'Khách VIP quét khuôn mặt FaceID (laser xanh, thanh chắn mở 90°) và chạm Kiosk tra cứu tức thì.' },
            { title: 'Bước 3 • Lên Thang Máy Kính T1 → T3', desc: 'Khách VIP vào thang máy kính bên phải, cửa kính đóng lại và cabin đưa lên Tầng 3.' },
            { title: 'Bước 4 • Demo Lõi AI RAG tại P302 (T3)', desc: 'Kỹ sư Hoàng Nam trình diễn quả cầu Hologram 3D & luồng cáp quang giải đáp chính sách trong 0.8s.' },
            { title: 'Bước 5 • Lên T4 & Demo Tính Lương OT (P401)', desc: 'Lên Tầng 4, Trưởng nhóm Minh Anh chạy thử bảng lương & tăng ca OT tự động cho doanh nghiệp khách hàng.' },
            { title: 'Bước 6 • Lên T5 Ký Kết Hợp Đồng với Giám Đốc (P503)', desc: 'CEO Minh tiếp đón khách tại P503, hai bên ký duyệt & đóng dấu mộc xanh kích hoạt hệ thống.' },
            { title: 'Bước 7 • Tiễn Khách & Hoàn Tất Quy Trình', desc: 'Khách VIP xuống Tầng 1 lên xe rời đi, hiển thị tổng kết triển khai và tòa nhà về nhịp bình thường.' }
        ];

        let vipCarAnim = null;

        function startVipCustomerWorkflow(guestIndex = 0) {
            if (autoTourState) stopAutoTour();
            if (selectedRoomId !== null) exitRoomInspection();
            setFloorFilter('all');

            const guest = VIP_GUEST_PROFILES[guestIndex] || VIP_GUEST_PROFILES[0];
            simulationMode = 'VIP_FLOW';
            activeIncident = null;
            activeActorStaffId = 'VIP';
            document.getElementById('incident-tracker').classList.add('hidden');
            document.getElementById('checkout-tracker-panel').classList.add('hidden');

            vipWorkflowState = {
                guest,
                stepIndex: 0,
                stepToken: 0,
                completed: false
            };

            document.getElementById('sim-mode-indicator').textContent = `★ Đang Tiếp Đón Khách VIP: ${guest.name} (${guest.title})`;
            document.getElementById('sim-mode-indicator').className = 'text-[9.5px] sm:text-[10.5px] font-bold tracking-wide text-amber-300';

            const panel = document.getElementById('vip-workflow-panel');
            panel.classList.remove('hidden');
            document.getElementById('vip-panel-guest-name').textContent = `${guest.name} • ${guest.title}`;
            document.getElementById('vip-panel-guest-need').textContent = `Nhu cầu: ${guest.need}`;
            document.getElementById('vip-summary-card').classList.add('hidden');
            document.getElementById('vip-next-step-btn').disabled = false;
            document.getElementById('vip-next-step-btn').classList.remove('opacity-50');

            const lan = staffControllers['lan'];
            if (lan) {
                lan.waypoints = [];
                lan.currentFloor = 1;
                lan.isSitting = false;
                lan.root.visible = true;
                lan.root.position.set(-8.0, getFloorElevation(1), -1.0);
                lan.setActionBubble('Sẵn sàng đón Khách VIP tại sảnh P101', 'active-task', 0);
            }

            vipCarGroup.visible = true;
            vipCarGroup.position.set(32, -0.42, 11.9);
            vipCarGroup.rotation.y = Math.PI;
            vipGuestCtrl.root.visible = false;
            vipGuestCtrl.vipCard.visible = false;
            vipGuestCtrl.currentFloor = 1;
            vipGuestCtrl.inElevator = false;
            vipGuestCtrl.waypoints = [];

            runVipStep(0);
        }

        function renderVipWorkflowUI(idx, isDoneAll = false) {
            const pct = isDoneAll ? 100 : Math.round(((idx + 1) / VIP_WORKFLOW_STEPS_DEF.length) * 100);
            document.getElementById('vip-step-status-label').textContent = isDoneAll
                ? '✓ Hoàn tất 7/7 bước phục vụ Khách Doanh Nghiệp'
                : `Đang thực hiện Bước ${idx + 1}/7`;
            document.getElementById('vip-progress-pct').textContent = `${pct}%`;
            document.getElementById('vip-progress-bar').style.width = `${pct}%`;

            const listEl = document.getElementById('vip-steps-list');
            listEl.innerHTML = '';
            VIP_WORKFLOW_STEPS_DEF.forEach((st, i) => {
                const done = isDoneAll || i < idx;
                const cur = !isDoneAll && i === idx;
                const row = document.createElement('div');
                row.className = `p-2 rounded-xl border transition ${
                    cur ? 'bg-amber-500/20 border-amber-500 font-bold text-amber-900 dark:text-amber-100 shadow-sm' :
                    (done ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-800 dark:text-emerald-200' :
                    'bg-amber-900/10 border-transparent opacity-60')
                }`;
                row.innerHTML = `
                    <div class="flex items-center justify-between gap-1">
                        <span>${done ? '✓' : (cur ? '▶' : '•')} ${st.title}</span>
                    </div>
                    ${cur ? `<div class="text-[10px] font-medium opacity-90 mt-0.5 leading-snug">${st.desc}</div>` : ''}
                `;
                listEl.appendChild(row);
                if (cur) row.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
            });
        }

        function runVipStep(idx) {
            if (simulationMode !== 'VIP_FLOW' || !vipWorkflowState) return;
            vipWorkflowState.stepIndex = idx;
            vipWorkflowState.stepToken += 1;
            const token = vipWorkflowState.stepToken;
            const guest = vipWorkflowState.guest;

            if (idx >= VIP_WORKFLOW_STEPS_DEF.length) {
                completeVipWorkflow();
                return;
            }

            renderVipWorkflowUI(idx, false);

            const advanceIfSameToken = (delayMs) => {
                setTimeout(() => {
                    if (simulationMode === 'VIP_FLOW' && vipWorkflowState && vipWorkflowState.stepToken === token) {
                        runVipStep(idx + 1);
                    }
                }, delayMs);
            };

            const lan = staffControllers['lan'];
            const hoangnam = staffControllers['hoangnam'];
            const minhanh = staffControllers['minhanh'];
            const minh = staffControllers['minh'];

            if (idx === 0) {
                vipCarGroup.visible = true;
                vipCarAnim = {
                    mode: 'ARRIVE',
                    startX: 30,
                    targetX: -8.0,
                    progress: 0,
                    duration: 2.0,
                    onDone: () => {
                        if (simulationMode !== 'VIP_FLOW' || vipWorkflowState.stepToken !== token) return;
                        vipGuestCtrl.root.visible = true;
                        vipGuestCtrl.currentFloor = 1;
                        vipGuestCtrl.root.position.set(-8.0, -0.32, 10.5);
                        vipGuestCtrl.setVipBubble(guest.badgeLabel, 'Sảnh T1', 'Bước xuống xe tiến vào sảnh công ty...');

                        if (lan) {
                            lan.walkDirect(-7.1, 1.3, () => {
                                lan.root.rotation.y = 0;
                                lan.currentAnim = 'consult';
                                lan.setActionBubble('Chào đón CEO & cấp thẻ VIP phát sáng!', 'active-task', 2200);
                            });
                        }

                        vipGuestCtrl.walkDirect(-8.0, 1.3, () => {
                            vipGuestCtrl.root.rotation.y = Math.PI;
                            vipGuestCtrl.currentAnim = 'consult';
                            vipGuestCtrl.vipCard.visible = true;
                            vipGuestCtrl.setVipBubble(guest.badgeLabel, 'P101', 'Đã nhận thẻ VIP phát sáng tại Lễ tân!');
                            spawnGreenStampVFX(-8.0, getFloorElevation(1), 1.0, '★ THẺ VIP ĐÃ CẤP');
                            advanceIfSameToken(2000);
                        });
                    }
                };

            } else if (idx === 1) {
                vipGuestCtrl.root.visible = true;
                vipGuestCtrl.currentFloor = 1;
                vipGuestCtrl.vipCard.visible = true;
                vipGuestCtrl.setVipBubble(guest.badgeLabel, 'P102', 'Trải nghiệm cổng FaceID AI...');

                vipGuestCtrl.walkViaCorridor(-1.05, 0.9, () => {
                    vipGuestCtrl.root.rotation.y = Math.PI;
                    vipGuestCtrl.currentAnim = 'faceid';
                    vipGuestCtrl.setVipBubble(guest.badgeLabel, 'P102', '✓ Quét FaceID 0.25s • Thanh chắn mở 90°!');

                    const gate = interactiveDevices.faceidGate;
                    if (gate) {
                        gate.archMat.color.setHex(0xfbbf24);
                        gate.archMat.emissive.setHex(0xfbbf24);
                        gate.flap.rotation.y = Math.PI / 2;
                        gate.laser.visible = true;
                        gate.laser.material.color.setHex(0x22c55e);
                        gate.faceScreen.material = createMonitorMaterial('faceid_vip');
                    }
                    spawnFiberDataPulse(1, 2, 0xfbbf24);

                    setTimeout(() => {
                        if (simulationMode !== 'VIP_FLOW' || vipWorkflowState.stepToken !== token) return;
                        if (gate) {
                            gate.laser.visible = false;
                            gate.flap.rotation.y = 0;
                            gate.archMat.color.setHex(0x0d9488);
                            gate.archMat.emissive.setHex(0x0d9488);
                            gate.faceScreen.material = createMonitorMaterial('faceid');
                        }
                        vipGuestCtrl.walkViaCorridor(6.7, 0.35, () => {
                            vipGuestCtrl.root.rotation.y = Math.PI;
                            vipGuestCtrl.currentAnim = 'kiosk';
                            vipGuestCtrl.setVipBubble(guest.badgeLabel, 'P103', 'Chạm màn hình Kiosk HR 24/7!');
                            if (interactiveDevices.kioskScreen) {
                                interactiveDevices.kioskScreen.material = createMonitorMaterial('kiosk_vip');
                            }
                            advanceIfSameToken(1900);
                        });
                    }, 1800);
                });

            } else if (idx === 2) {
                if (interactiveDevices.kioskScreen) {
                    interactiveDevices.kioskScreen.material = createMonitorMaterial('kiosk');
                }
                vipGuestCtrl.setVipBubble(guest.badgeLabel, 'Thang máy', 'Vào thang máy kính lên Tầng 3...');
                vipGuestCtrl.walkViaCorridor(11.6, 2.3, () => {
                    requestElevatorRide(vipGuestCtrl, vipGuestCtrl.currentFloor, 3, () => {
                        vipGuestCtrl.setVipBubble(guest.badgeLabel, 'Tầng 3', 'Đã lên Tầng 3 • Khu Lõi AI Agent');
                        advanceIfSameToken(800);
                    });
                });

            } else if (idx === 3) {
                vipGuestCtrl.currentFloor = 3;
                if (hoangnam) {
                    hoangnam.currentFloor = 3;
                    hoangnam.walkViaCorridor(0.3, 0.4, () => {
                        hoangnam.root.rotation.y = -Math.PI / 2;
                        hoangnam.currentAnim = 'point';
                        hoangnam.setActionBubble('Demo AI Hologram & RAG giải đáp 0.8s!', 'active-task', 3000);
                    });
                }
                vipGuestCtrl.walkViaCorridor(1.6, 0.6, () => {
                    vipGuestCtrl.root.rotation.y = -Math.PI / 2;
                    vipGuestCtrl.currentAnim = 'consult';
                    vipGuestCtrl.setVipBubble(guest.badgeLabel, 'P302', 'Xem demo AI RAG & Hologram 3D!');
                    spawnFiberDataPulse(3, 1, 0xa855f7);
                    spawnFiberDataPulse(3, 4, 0x38bdf8);
                    spawnCodeBurst(-1.2, getFloorElevation(3), 0.1, 0xa855f7, 12);
                    advanceIfSameToken(2900);
                });

            } else if (idx === 4) {
                vipGuestCtrl.setVipBubble(guest.badgeLabel, 'Thang máy', 'Lên Tầng 4 xem Động cơ Tính Lương...');
                vipGuestCtrl.walkViaCorridor(11.6, 2.3, () => {
                    requestElevatorRide(vipGuestCtrl, vipGuestCtrl.currentFloor, 4, () => {
                        if (minhanh) {
                            minhanh.currentFloor = 4;
                            minhanh.walkViaCorridor(-8.0, 0.35, () => {
                                minhanh.root.rotation.y = Math.PI;
                                minhanh.isSitting = true;
                                minhanh.currentAnim = 'typing';
                                minhanh.setActionBubble('Chạy thử bảng lương & OT công ty khách!', 'active-task', 2900);
                            });
                        }
                        if (interactiveDevices.payrollWallTV) {
                            interactiveDevices.payrollWallTV.material = createMonitorMaterial('payroll_vip');
                        }
                        vipGuestCtrl.walkViaCorridor(-6.4, 0.5, () => {
                            vipGuestCtrl.root.rotation.y = Math.PI;
                            vipGuestCtrl.currentAnim = 'point';
                            vipGuestCtrl.setVipBubble(guest.badgeLabel, 'P401', 'Kiểm tra bảng lương & OT 350 NV tự động!');
                            spawnCodeBurst(-8.0, getFloorElevation(4), -0.4, 0x10b981, 12);
                            spawnGreenStampVFX(-8.0, getFloorElevation(4), -0.2, '✓ KHỚP LƯƠNG & OT');
                            advanceIfSameToken(2900);
                        });
                    });
                });

            } else if (idx === 5) {
                if (interactiveDevices.payrollWallTV) {
                    interactiveDevices.payrollWallTV.material = createMonitorMaterial('payroll');
                }
                vipGuestCtrl.setVipBubble(guest.badgeLabel, 'Thang máy', 'Lên Tầng 5 gặp Giám Đốc Điều Hành...');
                vipGuestCtrl.walkViaCorridor(11.6, 2.3, () => {
                    requestElevatorRide(vipGuestCtrl, vipGuestCtrl.currentFloor, 5, () => {
                        if (minh) {
                            minh.currentFloor = 5;
                            minh.walkViaCorridor(8.0, -0.75, () => {
                                minh.root.rotation.y = 0;
                                minh.isSitting = true;
                                minh.currentAnim = 'stamp';
                                minh.setActionBubble('Ký kết hợp đồng triển khai AI HR Hub!', 'active-task', 3000);
                            });
                        }
                        if (interactiveDevices.execWallTV) {
                            interactiveDevices.execWallTV.material = createMonitorMaterial('contract_vip');
                        }
                        vipGuestCtrl.walkViaCorridor(8.0, 0.95, () => {
                            vipGuestCtrl.root.rotation.y = Math.PI;
                            vipGuestCtrl.isSitting = true;
                            vipGuestCtrl.currentAnim = 'stamp';
                            vipGuestCtrl.setVipBubble(guest.badgeLabel, 'P503', '✓ Ký duyệt hợp đồng triển khai giải pháp!');

                            if (fiberCoreMat) fiberCoreMat.emissiveIntensity = 1.35;
                            spawnFiberDataPulse(5, 1, 0xfbbf24);
                            spawnFiberDataPulse(1, 5, 0x22c55e);
                            spawnGreenStampVFX(8.0, getFloorElevation(5), 0.1, '✓ ĐÃ KÝ KẾT & KÍCH HOẠT');
                            advanceIfSameToken(3100);
                        });
                    });
                });

            } else if (idx === 6) {
                if (fiberCoreMat) fiberCoreMat.emissiveIntensity = 0.65;
                if (interactiveDevices.execWallTV) {
                    interactiveDevices.execWallTV.material = createMonitorMaterial('exec_sec');
                }
                vipGuestCtrl.isSitting = false;
                vipGuestCtrl.setVipBubble(guest.badgeLabel, 'Thang máy', 'Xuống Tầng 1 ra xe kết thúc chuyến thăm...');
                vipGuestCtrl.walkViaCorridor(11.6, 2.3, () => {
                    requestElevatorRide(vipGuestCtrl, vipGuestCtrl.currentFloor, 1, () => {
                        if (lan) {
                            lan.walkDirect(-7.1, 1.3, () => {
                                lan.root.rotation.y = 0;
                                lan.currentAnim = 'consult';
                                lan.setActionBubble('Cảm ơn & tiễn Khách VIP ra xe!', 'active-task', 2200);
                            });
                        }
                        vipGuestCtrl.walkViaCorridor(-8.0, 10.5, () => {
                            vipGuestCtrl.root.visible = false;
                            vipGuestCtrl.vipCard.visible = false;
                            vipCarAnim = {
                                mode: 'LEAVE',
                                startX: -8.0,
                                targetX: -48,
                                progress: 0,
                                duration: 2.0,
                                onDone: () => {
                                    vipCarGroup.visible = false;
                                    completeVipWorkflow();
                                }
                            };
                        });
                    });
                });
            }
        }

        function completeVipWorkflow() {
            if (!vipWorkflowState) return;
            vipWorkflowState.completed = true;
            const guest = vipWorkflowState.guest;

            renderVipWorkflowUI(VIP_WORKFLOW_STEPS_DEF.length - 1, true);
            document.getElementById('vip-next-step-btn').disabled = true;
            document.getElementById('vip-next-step-btn').classList.add('opacity-50');

            const sumCard = document.getElementById('vip-summary-card');
            sumCard.classList.remove('hidden');
            document.getElementById('vip-summary-content').innerHTML = `
                <div><strong>• Khách hàng:</strong> ${guest.name} (${guest.title})</div>
                <div><strong>• Vấn đề:</strong> ${guest.need}</div>
                <div><strong>• Giải pháp AI đã áp dụng:</strong> ${guest.solution}</div>
                <div><strong>• Kết quả đạt được:</strong> <span class="text-emerald-800 dark:text-emerald-300 font-bold">${guest.result}</span></div>
            `;

            setTimeout(() => {
                if (simulationMode === 'VIP_FLOW' && vipWorkflowState && vipWorkflowState.completed) {
                    stopVipWorkflowAndReset();
                }
            }, 5200);
        }

        function stopVipWorkflowAndReset() {
            vipWorkflowState = null;
            vipCarAnim = null;
            if (vipCarGroup) vipCarGroup.visible = false;
            if (vipGuestCtrl) {
                vipGuestCtrl.root.visible = false;
                vipGuestCtrl.vipCard.visible = false;
                vipGuestCtrl.waypoints = [];
            }
            if (fiberCoreMat) fiberCoreMat.emissiveIntensity = 0.65;
            if (interactiveDevices.kioskScreen) interactiveDevices.kioskScreen.material = createMonitorMaterial('kiosk');
            if (interactiveDevices.payrollWallTV) interactiveDevices.payrollWallTV.material = createMonitorMaterial('payroll');
            if (interactiveDevices.execWallTV) interactiveDevices.execWallTV.material = createMonitorMaterial('exec_sec');

            document.getElementById('vip-workflow-panel').classList.add('hidden');
            resetAllStaffToAmbient();
        }

        /**
         * ============================================================================
         * 14. NHỊP LÀM VIỆC HÀNG NGÀY & 4 KỊCH BẢN SỰ CỐ VẬN HÀNH
         * ============================================================================
         */
        function stepAmbientDailyRoutine(st) {
            if (simulationMode !== 'AMBIENT') return;
            if (st.waypoints.length > 0 || st.inElevator || st.isCheckedOut) return;

            const id = st.profile.id;
            st.ambientStage = (st.ambientStage + 1) % 3;

            if (id === 'duchuy') {
                st.tabletMesh.visible = true;
                if (st.ambientStage === 1) {
                    st.setActionBubble('Giám sát cảm biến FaceID P102');
                    st.walkViaCorridor(1.5, 0.4, () => {
                        st.root.rotation.y = Math.PI;
                        st.currentAnim = 'tablet';
                        st.ambientTimer = 4.2;
                    });
                } else {
                    st.setActionBubble('Kiểm tra cổng Turnstile P102');
                    st.walkViaCorridor(-0.6, 0.9, () => {
                        st.root.rotation.y = Math.PI;
                        st.currentAnim = 'point';
                        st.ambientTimer = 3.8;
                    });
                }
            } else if (id === 'thuha') {
                if (st.ambientStage === 1) {
                    st.setActionBubble('Hỗ trợ tra cứu Kiosk HR P103');
                    st.walkViaCorridor(6.7, 0.35, () => {
                        st.root.rotation.y = Math.PI;
                        st.currentAnim = 'kiosk';
                        st.ambientTimer = 4.0;
                    });
                } else {
                    st.setActionBubble('Tư vấn chính sách nhân sự tại P103');
                    st.walkViaCorridor(8.2, 0.7, () => {
                        st.root.rotation.y = Math.PI;
                        st.currentAnim = 'consult';
                        st.ambientTimer = 3.8;
                    });
                }
            } else if (id === 'lan') {
                if (st.ambientStage !== 2) {
                    st.setActionBubble('Trực sảnh lễ tân & đón khách P101');
                    st.walkViaCorridor(-8.0, -1.25, () => {
                        st.root.rotation.y = 0;
                        st.isSitting = true;
                        st.currentAnim = 'typing';
                        st.ambientTimer = 5.4;
                    });
                } else {
                    st.setActionBubble('Hỗ trợ khách hàng tại sảnh P101');
                    st.walkViaCorridor(-7.2, 0.6, () => {
                        st.root.rotation.y = 0;
                        st.currentAnim = 'consult';
                        st.ambientTimer = 3.8;
                    });
                }
            } else if (id === 'tuananh') {
                if (st.ambientStage !== 2) {
                    st.tabletMesh.visible = false;
                    st.setActionBubble('Đồng bộ log vân tay/GPS P201');
                    st.walkViaCorridor(-7.2, 0.35, () => {
                        st.root.rotation.y = Math.PI;
                        st.isSitting = true;
                        st.currentAnim = 'typing';
                        st.ambientTimer = 5.2;
                    });
                } else {
                    st.tabletMesh.visible = true;
                    st.setActionBubble('Kiểm tra cụm Server log P201');
                    st.walkViaCorridor(-10.0, -0.4, () => {
                        st.root.rotation.y = Math.PI;
                        st.currentAnim = 'tablet';
                        st.ambientTimer = 3.8;
                    });
                }
            } else if (id === 'hoangnam') {
                if (st.ambientStage === 1) {
                    st.tabletMesh.visible = true;
                    st.setActionBubble('Giám sát AI Hologram P302');
                    st.walkViaCorridor(1.2, 0.4, () => {
                        st.root.rotation.y = -Math.PI / 2;
                        st.currentAnim = 'tablet';
                        st.ambientTimer = 4.6;
                    });
                } else {
                    st.tabletMesh.visible = false;
                    st.setActionBubble('Tối ưu mô hình LLM P303');
                    st.walkViaCorridor(8.0, 0.35, () => {
                        st.root.rotation.y = Math.PI;
                        st.isSitting = true;
                        st.currentAnim = 'typing';
                        st.ambientTimer = 5.2;
                    });
                }
            } else if (id === 'minhanh') {
                if (st.ambientStage !== 2) {
                    st.setActionBubble('Tính lương & OT tự động P401');
                    st.walkViaCorridor(-8.0, 0.35, () => {
                        st.root.rotation.y = Math.PI;
                        st.isSitting = true;
                        st.currentAnim = 'typing';
                        st.ambientTimer = 5.5;
                    });
                } else {
                    st.setActionBubble('Kiểm tra công thức OT P402');
                    st.walkViaCorridor(0.0, 0.35, () => {
                        st.root.rotation.y = Math.PI;
                        st.isSitting = true;
                        st.currentAnim = 'typing';
                        st.ambientTimer = 4.8;
                    });
                }
            } else if (id === 'ngocmai') {
                if (st.ambientStage !== 2) {
                    st.setActionBubble('Kiểm toán & xuất phiếu lương P403');
                    st.walkViaCorridor(8.0, 0.35, () => {
                        st.root.rotation.y = Math.PI;
                        st.isSitting = true;
                        st.currentAnim = 'typing';
                        st.ambientTimer = 5.2;
                    });
                } else {
                    st.setActionBubble('Đối chiếu Thuế TNCN & BHXH P402');
                    st.walkViaCorridor(0.0, 0.35, () => {
                        st.root.rotation.y = Math.PI;
                        st.isSitting = true;
                        st.currentAnim = 'typing';
                        st.ambientTimer = 4.6;
                    });
                }
            } else if (id === 'quocbao') {
                st.setActionBubble('Vận hành khiên bảo mật AES-256 P501');
                st.walkViaCorridor(-6.6, 0.35, () => {
                    st.root.rotation.y = Math.PI;
                    st.isSitting = true;
                    st.currentAnim = 'typing';
                    st.ambientTimer = 5.5;
                });
            } else if (id === 'khanhlinh') {
                st.setActionBubble('Phân tích biểu đồ HR BI 3D tại P502');
                st.walkViaCorridor(-1.8, 0.8, () => {
                    st.root.rotation.y = Math.PI;
                    st.currentAnim = 'point';
                    st.ambientTimer = 4.5;
                });
            } else if (id === 'minh') {
                st.setActionBubble('Điều hành chiến lược tại P503');
                st.walkViaCorridor(8.0, -0.75, () => {
                    st.root.rotation.y = 0;
                    st.isSitting = true;
                    st.currentAnim = 'typing';
                    st.ambientTimer = 5.5;
                });
            }
        }

        function resetAllStaffToAmbient() {
            simulationMode = 'AMBIENT';
            activeIncident = null;
            activeActorStaffId = null;
            checkoutState = null;
            document.getElementById('incident-tracker').classList.add('hidden');
            document.getElementById('checkout-tracker-panel').classList.add('hidden');
            document.getElementById('sim-mode-indicator').textContent = '● Phố Việt Nam • Trà Đá Bà Ba & Văn Phòng AI HR (5 Nam • 5 Nữ)';
            document.getElementById('sim-mode-indicator').className = 'text-[9.5px] sm:text-[10.5px] font-bold tracking-wide text-amber-200';

            Object.values(staffControllers).forEach((st, idx) => {
                st.waypoints = [];
                st.onArrive = null;
                st.inElevator = false;
                st.isSitting = false;
                st.isCheckedOut = false;
                st.root.visible = true;
                st.tabletMesh.visible = false;
                st.currentFloor = st.profile.floor;
                st.root.position.set(st.profile.homePos.x, getFloorElevation(st.profile.floor), st.profile.homePos.z);
                st.root.rotation.y = st.profile.homeRot || 0;
                st.setActionBubble(st.profile.defaultAction, '', 0);
                st.ambientTimer = 0.6 + idx * 0.55;
            });
        }

        function executeIncidentAction(staffId, stepCode, onDone) {
            const st = staffControllers[staffId];
            if (!st) return;

            activeActorStaffId = staffId;
            st.tabletMesh.visible = false;
            st.isSitting = false;
            st.root.visible = true;

            const finish = (ms, nextLbl = st.profile.defaultAction) => {
                setTimeout(() => {
                    st.currentAnim = 'idle';
                    st.tabletMesh.visible = false;
                    st.setActionBubble(nextLbl, '', 0);
                    if (onDone) onDone();
                }, ms);
            };

            if (stepCode === 'inc1_step1') {
                st.walkViaCorridor(-1.05, 0.9, () => {
                    st.root.rotation.y = Math.PI;
                    st.currentAnim = 'faceid';
                    st.setActionBubble('⚠ Lỗi đồng bộ FaceID ca sáng tại P102!', 'alert-task', 2400);
                    const gate = interactiveDevices.faceidGate;
                    if (gate) {
                        gate.archMat.color.setHex(0xef4444);
                        gate.archMat.emissive.setHex(0xef4444);
                        gate.flap.rotation.y = 0;
                        gate.laser.visible = true;
                        gate.laser.material.color.setHex(0xef4444);
                        gate.faceScreen.material = createMonitorMaterial('faceid_err');
                    }
                    spawnFiberDataPulse(1, 2, 0xef4444);
                    finish(2400, 'Đã gửi báo lỗi đồng bộ lên P201');
                });

            } else if (stepCode === 'inc1_step2') {
                st.walkViaCorridor(-7.2, 0.35, () => {
                    st.root.rotation.y = Math.PI;
                    st.isSitting = true;
                    st.currentAnim = 'typing';
                    st.setActionBubble('Kiểm tra hàng đợi log P201 & bắn lên T5...', 'active-task', 2300);
                    spawnCodeBurst(-7.2, getFloorElevation(2), -0.4, 0x3b82f6, 8);
                    spawnFiberDataPulse(2, 5, 0x3b82f6);
                    finish(2300, 'Đã chuyển yêu cầu đồng bộ lên T5');
                });

            } else if (stepCode === 'inc1_step3') {
                st.walkViaCorridor(-6.6, 0.35, () => {
                    st.root.rotation.y = Math.PI;
                    st.isSitting = true;
                    st.currentAnim = 'typing';
                    st.setActionBubble('Cấu hình lại Cloud API đồng bộ FaceID (P501)', 'active-task', 2400);
                    spawnCodeBurst(-6.6, getFloorElevation(5), -0.4, 0x0d9488, 10);
                    spawnFiberDataPulse(5, 1, 0x22c55e);
                    finish(2400, 'API đồng bộ FaceID đã ổn định');
                });

            } else if (stepCode === 'inc1_step4') {
                st.walkViaCorridor(-1.05, 0.9, () => {
                    st.root.rotation.y = Math.PI;
                    st.currentAnim = 'faceid';
                    st.setActionBubble('✓ Quét laser xanh thành công • Mở cổng 90°', 'active-task', 2400);
                    const gate = interactiveDevices.faceidGate;
                    if (gate) {
                        gate.archMat.color.setHex(0x22c55e);
                        gate.archMat.emissive.setHex(0x22c55e);
                        gate.flap.rotation.y = Math.PI / 2;
                        gate.laser.visible = true;
                        gate.laser.material.color.setHex(0x22c55e);
                        gate.faceScreen.material = createMonitorMaterial('faceid_ok');
                    }
                    setTimeout(() => {
                        if (gate) {
                            gate.laser.visible = false;
                            gate.flap.rotation.y = 0;
                            gate.archMat.color.setHex(0x0d9488);
                            gate.archMat.emissive.setHex(0x0d9488);
                            gate.faceScreen.material = createMonitorMaterial('faceid');
                        }
                        st.currentAnim = 'idle';
                        st.setActionBubble('Check-in đồng bộ thành công!', '', 0);
                        if (onDone) onDone();
                    }, 2400);
                });

            } else if (stepCode === 'inc2_step1') {
                st.walkViaCorridor(6.7, 0.35, () => {
                    st.root.rotation.y = Math.PI;
                    st.currentAnim = 'kiosk';
                    st.setActionBubble('Tra cứu Kiosk P103 → Kiểm tra thiếu OT 200%', 'alert-task', 2300);
                    spawnFiberDataPulse(1, 4, 0xf59e0b);
                    finish(2300, 'Đã gửi phiếu khiếu nại OT lên T4');
                });

            } else if (stepCode === 'inc2_step2') {
                st.walkViaCorridor(8.0, 0.35, () => {
                    st.root.rotation.y = Math.PI;
                    st.isSitting = true;
                    st.currentAnim = 'typing';
                    st.setActionBubble('Mở hồ sơ kiểm toán OT tại P403', 'active-task', 2100);
                    spawnFiberDataPulse(4, 2, 0x10b981);
                    finish(2100, 'Đã chuyển yêu cầu đối soát xuống P202');
                });

            } else if (stepCode === 'inc2_step3') {
                const moveAndAuditP202 = () => {
                    st.walkViaCorridor(0.0, 0.35, () => {
                        st.root.rotation.y = Math.PI;
                        st.isSitting = true;
                        st.currentAnim = 'typing';
                        st.setActionBubble('Đối soát log tăng ca OT 200% tại P202', 'active-task', 2300);
                        spawnCodeBurst(0.0, getFloorElevation(2), -0.4, 0x3b82f6, 8);
                        spawnFiberDataPulse(2, 4, 0x3b82f6);
                        finish(2300, 'Đã xác nhận đủ giờ OT gửi T4');
                    });
                };
                if (st.currentFloor !== 2) {
                    st.setActionBubble('Đi thang máy tới T2 phòng P202...', 'active-task', 2400);
                    st.walkViaCorridor(11.6, 2.3, () => {
                        requestElevatorRide(st, st.currentFloor, 2, moveAndAuditP202);
                    });
                } else {
                    moveAndAuditP202();
                }

            } else if (stepCode === 'inc2_step4') {
                const runPayrollAtP401 = () => {
                    st.walkViaCorridor(-8.0, 0.35, () => {
                        st.root.rotation.y = Math.PI;
                        st.isSitting = true;
                        st.currentAnim = 'typing';
                        st.setActionBubble('Chạy lại bảng lương & đóng dấu bù OT (P401)', 'active-task', 2500);
                        spawnCodeBurst(-8.0, getFloorElevation(4), -0.4, 0x10b981, 10);
                        spawnGreenStampVFX(-8.0, getFloorElevation(4), -0.2, '✓ BÙ LƯƠNG OT 200%');
                        finish(2500, 'Đã phê duyệt bù lương OT 200%');
                    });
                };
                if (st.currentFloor !== 4) {
                    st.setActionBubble('Đi thang máy lên T4 phòng P401...', 'active-task', 2400);
                    st.walkViaCorridor(11.6, 2.3, () => {
                        requestElevatorRide(st, st.currentFloor, 4, runPayrollAtP401);
                    });
                } else {
                    runPayrollAtP401();
                }

            } else if (stepCode === 'inc3_step1') {
                const scanRagAtP301 = () => {
                    st.walkViaCorridor(-9.4, -0.3, () => {
                        st.root.rotation.y = Math.PI;
                        st.currentAnim = 'point';
                        st.setActionBubble('Nạp văn bản Luật BHXH mới vào trụ RAG P301', 'active-task', 2300);
                        spawnCodeBurst(-9.4, getFloorElevation(3), -0.8, 0xa855f7, 9);
                        finish(2300, 'Đã mã hóa Vector DB tại P301');
                    });
                };
                if (st.currentFloor !== 3) {
                    st.setActionBubble('Đi thang máy lên T3 phòng RAG P301...', 'active-task', 2400);
                    st.walkViaCorridor(11.6, 2.3, () => {
                        requestElevatorRide(st, st.currentFloor, 3, scanRagAtP301);
                    });
                } else {
                    scanRagAtP301();
                }

            } else if (stepCode === 'inc3_step2') {
                st.walkViaCorridor(1.2, 0.4, () => {
                    st.root.rotation.y = -Math.PI / 2;
                    st.currentAnim = 'point';
                    st.setActionBubble('AI Orchestrator P302 đồng bộ chỉ mục 0.8s', 'active-task', 2200);
                    spawnFiberDataPulse(3, 4, 0xa855f7);
                    spawnFiberDataPulse(3, 1, 0x0d9488);
                    finish(2200, 'Lõi AI P302 đã cập nhật BHXH mới');
                });

            } else if (stepCode === 'inc3_step3') {
                st.walkViaCorridor(0.0, 0.35, () => {
                    st.root.rotation.y = Math.PI;
                    st.isSitting = true;
                    st.currentAnim = 'typing';
                    st.setActionBubble('Cập nhật mức trích BHXH 10.5% tại P402', 'active-task', 2200);
                    spawnCodeBurst(0.0, getFloorElevation(4), -0.4, 0x10b981, 8);
                    finish(2200, 'Đã đồng bộ công thức BHXH P402');
                });

            } else if (stepCode === 'inc3_step4') {
                st.walkViaCorridor(6.7, 0.35, () => {
                    st.root.rotation.y = Math.PI;
                    st.currentAnim = 'kiosk';
                    st.setActionBubble('✓ Xem trích dẫn Luật BHXH mới trên Kiosk P103', 'active-task', 2500);
                    if (interactiveDevices.kioskScreen) {
                        interactiveDevices.kioskScreen.material = createMonitorMaterial('kiosk_reply');
                        setTimeout(() => {
                            if (interactiveDevices.kioskScreen && simulationMode !== 'VIP_FLOW') {
                                interactiveDevices.kioskScreen.material = createMonitorMaterial('kiosk');
                            }
                        }, 4200);
                    }
                    finish(2500, 'Đã tra cứu chính sách BHXH mới');
                });

            } else if (stepCode === 'inc4_step1') {
                st.walkViaCorridor(1.2, 0.4, () => {
                    st.root.rotation.y = -Math.PI / 2;
                    st.currentAnim = 'point';
                    st.setActionBubble('⚠ Cảnh báo lưu lượng truy vấn cao tại P302!', 'alert-task', 2300);
                    spawnFiberDataPulse(3, 5, 0xf59e0b);
                    finish(2300, 'Đang điều phối cân bằng tải LLM');
                });

            } else if (stepCode === 'inc4_step2') {
                st.walkViaCorridor(-1.8, 0.8, () => {
                    st.root.rotation.y = Math.PI;
                    st.currentAnim = 'point';
                    st.setActionBubble('Kiểm tra chỉ số an toàn & KPI trên HR BI P502', 'active-task', 2200);
                    spawnCodeBurst(-1.8, getFloorElevation(5), 0.2, 0x8b5cf6, 9);
                    finish(2200, 'Biểu đồ HR BI P502 hoạt động ổn định');
                });

            } else if (stepCode === 'inc4_step3') {
                st.walkViaCorridor(-6.6, 0.35, () => {
                    st.root.rotation.y = Math.PI;
                    st.isSitting = true;
                    st.currentAnim = 'typing';
                    st.setActionBubble('Kích hoạt Cloud Auto-Scale & AES-256 (P501)', 'active-task', 2400);
                    spawnCodeBurst(-6.6, getFloorElevation(5), -0.4, 0xf59e0b, 10);
                    spawnFiberDataPulse(5, 3, 0x22c55e);
                    finish(2400, 'Khiên bảo mật AES-256 & Cloud đã mở rộng');
                });

            } else if (stepCode === 'inc4_step4') {
                st.walkViaCorridor(8.0, -0.75, () => {
                    st.root.rotation.y = 0;
                    st.isSitting = true;
                    st.currentAnim = 'stamp';
                    st.setActionBubble('✓ Xác nhận hệ thống ổn định 99.99% (P503)', 'active-task', 2300);
                    spawnGreenStampVFX(8.0, getFloorElevation(5), 0.1, '✓ UPTIME 99.99%');
                    finish(2300, 'Hệ thống vận hành an toàn');
                });
            }
        }

        function executeManualStaffAction(staffId, actionId) {
            const map = {
                greet_vip: 'inc1_step4',
                leave_audit: 'inc2_step3',
                calibrate_faceid: 'inc1_step4',
                ride_t2_ot: 'inc2_step3',
                daily_faceid_kiosk: 'inc3_step4',
                report_faceid_err: 'inc1_step1',
                audit_gps: 'inc1_step2',
                ride_t5_api: 'inc1_step3',
                scan_law_rag: 'inc3_step1',
                tune_hologram: 'inc3_step2',
                llm_p303: 'inc4_step1',
                run_payroll: 'inc2_step4',
                audit_p403: 'inc2_step2',
                sign_vip_p503: 'inc4_step4',
                check_bi_p502: 'inc4_step2'
            };
            const code = map[actionId] || 'inc1_step4';
            executeIncidentAction(staffId, code, () => {
                if (simulationMode === 'AMBIENT') {
                    const st = staffControllers[staffId];
                    if (st) st.ambientTimer = 1.5;
                }
            });
        }

        /**
         * ============================================================================
         * 15. GIAO DIỆN ĐIỀU KHIỂN, MÔ PHỎNG SỰ CỐ & SOI PHÒNG
         * ============================================================================
         */
        function populateLeftPanels() {
            const incListEl = document.getElementById('incident-list');
            incListEl.innerHTML = '';
            INCIDENTS_DATA.forEach(inc => {
                const box = document.createElement('div');
                box.className = 'p-2.5 rounded-xl bg-amber-900/10 border border-amber-900/20';
                box.innerHTML = `
                    <span class="text-[9.5px] font-mono-tech font-extrabold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-800 border border-amber-600/30">${inc.badge}</span>
                    <div class="text-xs font-extrabold mt-1.5 leading-snug">${inc.title}</div>
                    <p class="text-[10.5px] opacity-80 mt-1 leading-relaxed">${inc.desc}</p>
                    <button class="mt-2 w-full py-1.5 px-2.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-bold text-[11px] transition">
                        ▶ Kích Hoạt Xử Lý Sự Cố
                    </button>
                `;
                box.querySelector('button').addEventListener('click', () => startIncidentSimulation(inc));
                incListEl.appendChild(box);
            });

            const staffListEl = document.getElementById('staff-control-list');
            staffListEl.innerHTML = '';
            STAFF_PROFILES.forEach(p => {
                const col = TIER_COLORS[p.floor].hex;
                const genderTag = p.gender === 'Nữ'
                    ? '<span class="text-pink-700 dark:text-pink-300 font-bold">♀</span>'
                    : '<span class="text-sky-700 dark:text-sky-300 font-bold">♂</span>';
                const issueDot = p.attendanceIssue
                    ? '<span class="w-2 h-2 rounded-full bg-amber-500 shrink-0" title="Cần chấm công bổ sung"></span>'
                    : '<span class="w-2 h-2 rounded-full bg-emerald-500 shrink-0" title="Đủ công"></span>';

                const btn = document.createElement('button');
                btn.className = 'w-full text-left p-2 rounded-xl bg-amber-900/10 hover:bg-teal-500/20 border border-transparent hover:border-teal-600 transition flex items-center justify-between gap-2';
                btn.innerHTML = `
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="w-7 h-7 rounded-lg text-white font-black text-[10px] flex items-center justify-center shrink-0 shadow" style="background:${col}">${p.avatar}</span>
                        <div class="min-w-0">
                            <div class="text-xs font-extrabold truncate flex items-center gap-1">${genderTag} <span>${p.name}</span> ${issueDot}</div>
                            <div class="text-[10px] opacity-75 truncate">${p.daysWorked}/${p.standardDays} công • ${p.roomId.toUpperCase()}</div>
                        </div>
                    </div>
                    <span class="px-1.5 py-0.5 rounded text-[9.5px] font-mono-tech font-bold bg-amber-900/15 shrink-0">T${p.floor}</span>
                `;
                btn.addEventListener('click', () => selectStaffMember(p.id));
                staffListEl.appendChild(btn);
            });

            const dirEl = document.getElementById('directory-list');
            dirEl.innerHTML = '';
            for (let f = 1; f <= 5; f++) {
                const tier = TIER_COLORS[f];
                const sec = document.createElement('div');
                sec.innerHTML = `
                    <div class="font-extrabold text-[10px] uppercase tracking-wider mb-1 flex items-center gap-1.5" style="color:${tier.hex}">
                        <span class="w-2 h-2 rounded-full" style="background:${tier.hex}"></span>
                        <span>${tier.name}</span>
                    </div>
                `;
                const list = document.createElement('div');
                list.className = 'flex flex-col gap-1';
                ROOMS_DATA.filter(r => r.floor === f).forEach(room => {
                    const btn = document.createElement('button');
                    btn.className = 'w-full text-left px-2 py-1.5 rounded-lg bg-amber-900/10 hover:bg-teal-500/20 transition flex items-center justify-between gap-1';
                    btn.innerHTML = `
                        <span class="font-semibold truncate">${room.title}</span>
                        <span class="text-[9.5px] font-mono-tech opacity-70 shrink-0">${room.roomCode}</span>
                    `;
                    btn.addEventListener('click', () => focusRoom(room.id));
                    list.appendChild(btn);
                });
                sec.appendChild(list);
                dirEl.appendChild(sec);
            }
        }

        function updateActiveStaffCardData(p) {
            const pay = calculateStaffPayroll(p);
            document.getElementById('staff-card-days').textContent = `${p.daysWorked}/${p.standardDays}`;
            document.getElementById('staff-card-ot').textContent = `${p.otHours}h`;
            document.getElementById('staff-card-net').textContent = `${(pay.net / 1000000).toFixed(1)}tr`;
        }

        function selectStaffMember(staffId) {
            const st = staffControllers[staffId];
            if (!st) return;

            selectedStaffId = staffId;
            Object.values(staffControllers).forEach(s => s.bubble.classList.remove('selected'));
            st.bubble.classList.add('selected');

            const pos = st.root.position;
            targetLookAt.set(pos.x, pos.y + 1.1, pos.z);
            targetCamPos.set(pos.x + 2.0, pos.y + 3.6, pos.z + 8.5);
            camAnimActive = true;

            const card = document.getElementById('active-staff-card');
            card.classList.remove('hidden');
            document.getElementById('staff-card-avatar').textContent = st.profile.avatar;
            document.getElementById('staff-card-name').textContent = st.profile.name;
            document.getElementById('staff-card-gender').textContent = st.profile.gender;
            document.getElementById('staff-card-gender').className = st.profile.gender === 'Nữ'
                ? 'px-1.5 py-0.5 rounded text-[9px] font-bold bg-pink-600/20 text-pink-800 border border-pink-600/30'
                : 'px-1.5 py-0.5 rounded text-[9px] font-bold bg-sky-600/20 text-sky-800 border border-sky-600/30';
            document.getElementById('staff-card-floor').textContent = `Tầng ${st.currentFloor}`;
            document.getElementById('staff-card-role').textContent = `${st.profile.role} • ${st.profile.roomId.toUpperCase()}`;

            updateActiveStaffCardData(st.profile);

            const recheckBtn = document.getElementById('staff-card-recheckin-btn');
            recheckBtn.onclick = () => triggerStaffReCheckIn(staffId);

            const actBox = document.getElementById('staff-card-actions');
            actBox.innerHTML = '';
            st.profile.actions.forEach(act => {
                const btn = document.createElement('button');
                btn.className = 'w-full text-left p-2 rounded-xl bg-amber-900/10 hover:bg-teal-600 hover:text-white border border-amber-900/20 transition';
                btn.innerHTML = `
                    <div class="text-xs font-bold">${act.label}</div>
                    <div class="text-[10px] opacity-80 mt-0.5">${act.desc}</div>
                `;
                btn.addEventListener('click', () => executeManualStaffAction(staffId, act.id));
                actBox.appendChild(btn);
            });
        }

        function startIncidentSimulation(inc) {
            if (autoTourState) stopAutoTour();
            if (simulationMode === 'VIP_FLOW') stopVipWorkflowAndReset();
            if (selectedRoomId !== null) exitRoomInspection();
            setFloorFilter('all');

            simulationMode = 'INCIDENT';
            activeIncident = inc;
            document.getElementById('checkout-tracker-panel').classList.add('hidden');

            document.getElementById('sim-mode-indicator').textContent = `⚠ Chế Độ Xử Lý Sự Cố Vận Hành: ${inc.title}`;
            document.getElementById('sim-mode-indicator').className = 'text-[9.5px] sm:text-[10.5px] font-bold tracking-wide text-amber-300';

            const tracker = document.getElementById('incident-tracker');
            tracker.classList.remove('hidden');
            document.getElementById('inc-tracker-title').textContent = inc.title;

            function runStep(idx) {
                if (simulationMode !== 'INCIDENT' || !activeIncident || activeIncident.id !== inc.id) return;
                if (idx >= inc.steps.length) {
                    document.getElementById('inc-step-counter').textContent = 'Hoàn tất ✓ (Tự động về nhịp bình thường)';
                    setTimeout(() => {
                        if (simulationMode === 'INCIDENT' && activeIncident && activeIncident.id === inc.id) {
                            resetAllStaffToAmbient();
                        }
                    }, 3200);
                    return;
                }

                activeActorStaffId = inc.steps[idx].staffId;
                document.getElementById('inc-step-counter').textContent = `Bước ${idx + 1}/${inc.steps.length}`;

                const stepsEl = document.getElementById('inc-tracker-steps');
                stepsEl.innerHTML = '';
                inc.steps.forEach((s, i) => {
                    const row = document.createElement('div');
                    const isDone = i < idx;
                    const isCur = i === idx;
                    row.className = `p-2 rounded-xl border ${
                        isCur ? 'bg-amber-500/20 border-amber-500 font-bold text-amber-900 dark:text-amber-200' :
                        (isDone ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-800 dark:text-emerald-300' :
                        'bg-amber-900/10 border-transparent opacity-60')
                    }`;
                    row.textContent = `${isDone ? '✓' : (isCur ? '▶' : '•')} ${s.text}`;
                    stepsEl.appendChild(row);
                });

                inc.steps[idx].run(() => {
                    setTimeout(() => runStep(idx + 1), 650);
                });
            }

            runStep(0);
        }

        function createFloatingLabels() {
            const container = document.getElementById('labels-container');
            ROOMS_DATA.forEach(room => {
                const wrapper = document.createElement('div');
                wrapper.className = 'room-label-wrapper';

                const label = document.createElement('div');
                label.className = 'room-label';
                label.style.borderLeftColor = TIER_COLORS[room.floor].hex;
                label.textContent = room.title;

                const stem = document.createElement('div');
                stem.className = 'room-label-stem';

                label.addEventListener('click', (e) => {
                    e.stopPropagation();
                    focusRoom(room.id);
                });

                wrapper.appendChild(label);
                wrapper.appendChild(stem);
                container.appendChild(wrapper);
                labelElements[room.id] = { wrapper, label };
            });
        }

        const tempVec = new THREE.Vector3();
        function updateFloatingLabels() {
            const widthHalf = window.innerWidth / 2;
            const heightHalf = window.innerHeight / 2;

            ROOMS_DATA.forEach(room => {
                const item = labelElements[room.id];
                if (!item) return;

                const fGroup = floorGroups[room.floor];
                const rContainer = roomContainers[room.id];
                const hiddenByInspect = (selectedRoomId !== null && selectedRoomId !== room.id);

                if (!fGroup || !fGroup.visible || !rContainer || !rContainer.visible || hiddenByInspect) {
                    item.wrapper.style.display = 'none';
                    return;
                }

                const rx = BAY_CENTER_X[room.bay];
                const ry = fGroup.position.y + SLAB_THICK + WALL_H + 0.08;
                tempVec.set(rx, ry, -0.4);
                tempVec.project(camera);

                if (tempVec.z > 1) {
                    item.wrapper.style.display = 'none';
                    return;
                }

                item.wrapper.style.display = 'flex';
                item.wrapper.style.left = `${(tempVec.x * widthHalf) + widthHalf}px`;
                item.wrapper.style.top = `${-(tempVec.y * heightHalf) + heightHalf}px`;
            });

            const now = performance.now();
            Object.values(staffControllers).forEach(st => {
                const fGroup = floorGroups[st.currentFloor];
                if (!showStaffBubbles || !st.root.visible || !fGroup || !fGroup.visible) {
                    st.bubble.style.display = 'none';
                    return;
                }

                if (st.taskDuration > 0) {
                    const pct = Math.min(100, ((now - st.taskStartTime) / st.taskDuration) * 100);
                    st.bubble.querySelector('.staff-progress-fill').style.width = `${pct}%`;
                }

                st.root.getWorldPosition(tempVec);
                tempVec.y += (st.isSitting ? 1.5 : 1.72);
                tempVec.project(camera);

                if (tempVec.z > 1) {
                    st.bubble.style.display = 'none';
                    return;
                }

                st.bubble.style.display = 'flex';
                st.bubble.style.left = `${(tempVec.x * widthHalf) + widthHalf}px`;
                st.bubble.style.top = `${-(tempVec.y * heightHalf) + heightHalf}px`;
            });

            teaStallActors.forEach(actor => {
                if (!actor.bubble) return;
                if (!showStaffBubbles || !actor.root.visible || selectedRoomId !== null) {
                    actor.bubble.style.display = 'none';
                    return;
                }
                actor.root.getWorldPosition(tempVec);
                tempVec.y += (actor.isSitting ? 1.55 : 1.72);
                tempVec.project(camera);
                if (tempVec.z <= 1) {
                    actor.bubble.style.display = 'flex';
                    actor.bubble.style.left = `${(tempVec.x * widthHalf) + widthHalf}px`;
                    actor.bubble.style.top = `${-(tempVec.y * heightHalf) + heightHalf}px`;
                } else {
                    actor.bubble.style.display = 'none';
                }
            });

            if (vipGuestCtrl && vipGuestCtrl.root.visible) {
                vipGuestCtrl.root.getWorldPosition(tempVec);
                tempVec.y += (vipGuestCtrl.isSitting ? 1.55 : 1.78);
                tempVec.project(camera);
                if (tempVec.z <= 1) {
                    vipGuestCtrl.bubble.style.display = 'flex';
                    vipGuestCtrl.bubble.style.left = `${(tempVec.x * widthHalf) + widthHalf}px`;
                    vipGuestCtrl.bubble.style.top = `${-(tempVec.y * heightHalf) + heightHalf}px`;
                } else {
                    vipGuestCtrl.bubble.style.display = 'none';
                }
            } else if (vipGuestCtrl) {
                vipGuestCtrl.bubble.style.display = 'none';
            }
        }

        function applyInspectionCutaway(room) {
            const targetFloor = room.floor;
            for (let f = 1; f <= 5; f++) {
                floorGroups[f].visible = (f <= targetFloor);
                if (floorShellGroups[f]) floorShellGroups[f].visible = !isSingleRoomDiorama;
            }
            if (rooftopGroup) rooftopGroup.visible = false;

            ROOMS_DATA.forEach(r => {
                const rc = roomContainers[r.id];
                if (!rc) return;
                rc.visible = (r.floor === targetFloor && isSingleRoomDiorama) ? (r.id === room.id) : true;
            });
        }

        function setRoomCameraAngle(room, angleMode) {
            currentRoomAngle = angleMode;
            document.querySelectorAll('.cam-angle-btn').forEach(btn => {
                if (btn.dataset.angle === angleMode) {
                    btn.className = 'cam-angle-btn active px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-teal-600 text-white transition';
                } else {
                    btn.className = 'cam-angle-btn px-2.5 py-1.5 rounded-xl text-[11px] font-semibold bg-amber-900/10 hover:bg-teal-600 hover:text-white transition';
                }
            });

            const fGroup = floorGroups[room.floor];
            const rx = BAY_CENTER_X[room.bay];
            const ry = fGroup.position.y + 1.4;
            targetLookAt.set(rx, ry, 0);

            if (angleMode === 'overview') {
                targetCamPos.set(rx + 2.6, ry + 5.2, 9.6);
            } else if (angleMode === 'closeup') {
                targetCamPos.set(rx, ry + 0.6, 5.8);
            } else if (angleMode === 'top') {
                targetCamPos.set(rx, ry + 9.5, 1.5);
            }
            camAnimActive = true;
        }

        function focusRoom(roomId, keepAngle = false) {
            const room = ROOMS_DATA.find(r => r.id === roomId);
            if (!room) return;

            selectedRoomId = roomId;
            Object.values(labelElements).forEach(item => item.label.classList.remove('active'));
            if (labelElements[roomId]) labelElements[roomId].label.classList.add('active');

            Object.entries(roomMeshes).forEach(([id, mesh]) => {
                mesh.material.opacity = (id === roomId) ? 0.14 : 0.0;
            });

            applyInspectionCutaway(room);

            document.getElementById('main-header').classList.add('hidden');
            document.getElementById('room-inspect-bar').classList.remove('hidden');
            document.getElementById('inspect-room-badge').textContent = `TẦNG ${room.floor} • ${room.roomCode}`;
            document.getElementById('inspect-room-name').textContent = room.shortName;

            setRoomCameraAngle(room, keepAngle ? currentRoomAngle : 'overview');
            openRoomDrawer(room);
        }

        function exitRoomInspection() {
            selectedRoomId = null;
            isSingleRoomDiorama = false;
            updateDioramaButtonUI();

            document.getElementById('room-inspect-bar').classList.add('hidden');
            document.getElementById('main-header').classList.remove('hidden');

            for (let f = 1; f <= 5; f++) {
                if (floorShellGroups[f]) floorShellGroups[f].visible = true;
            }
            ROOMS_DATA.forEach(r => { if (roomContainers[r.id]) roomContainers[r.id].visible = true; });

            setFloorFilter('all');
            closeRoomDrawer();

            targetCamPos.copy(defaultCamPos);
            targetLookAt.copy(defaultTarget);
            camAnimActive = true;
        }

        function updateDioramaButtonUI() {
            const btn = document.getElementById('btn-toggle-diorama');
            const lbl = document.getElementById('diorama-btn-label');
            if (isSingleRoomDiorama) {
                btn.className = 'px-2.5 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 bg-emerald-600 text-white shadow transition';
                lbl.textContent = 'Đang Hiện 1 Phòng (360°)';
            } else {
                btn.className = 'px-2.5 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 bg-amber-500 text-slate-950 shadow transition';
                lbl.textContent = 'Chỉ Hiện 1 Phòng';
            }
        }

        function openRoomDrawer(room) {
            const tier = TIER_COLORS[room.floor];
            const badge = document.getElementById('drawer-floor-badge');
            badge.textContent = `TẦNG ${room.floor} • ${room.roomCode}`;
            badge.style.borderColor = tier.hex;

            document.getElementById('drawer-title').textContent = room.title;
            document.getElementById('drawer-lead').textContent = room.lead;
            document.getElementById('drawer-role').textContent = room.role;
            document.getElementById('drawer-avatar').textContent = room.roomCode;

            document.getElementById('drawer-input').textContent = room.input;
            document.getElementById('drawer-process').textContent = room.process;
            document.getElementById('drawer-output').textContent = room.output;

            const toolsBox = document.getElementById('drawer-tools');
            toolsBox.innerHTML = '';
            room.tools.forEach(t => {
                const tag = document.createElement('span');
                tag.className = 'px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-teal-600/15 text-teal-800 border border-teal-600/30';
                tag.textContent = t;
                toolsBox.appendChild(tag);
            });

            document.getElementById('room-drawer').classList.remove('translate-x-full');
        }

        function closeRoomDrawer() {
            document.getElementById('room-drawer').classList.add('translate-x-full');
        }

        function setFloorFilter(floorVal) {
            if (selectedRoomId !== null) {
                selectedRoomId = null;
                isSingleRoomDiorama = false;
                updateDioramaButtonUI();
                document.getElementById('room-inspect-bar').classList.add('hidden');
                document.getElementById('main-header').classList.remove('hidden');
                for (let f = 1; f <= 5; f++) { if (floorShellGroups[f]) floorShellGroups[f].visible = true; }
                ROOMS_DATA.forEach(r => { if (roomContainers[r.id]) roomContainers[r.id].visible = true; });
                closeRoomDrawer();
            }

            activeFloorFilter = floorVal;
            document.querySelectorAll('.floor-btn').forEach(btn => {
                if (btn.dataset.floor === floorVal) {
                    btn.className = 'floor-btn active px-3 py-1.5 rounded-xl text-[11px] font-extrabold whitespace-nowrap transition bg-teal-600 text-white shadow';
                } else {
                    btn.className = 'floor-btn px-3 py-1.5 rounded-xl text-[11px] font-semibold whitespace-nowrap transition hover:bg-teal-500/20';
                }
            });

            if (floorVal === 'all') {
                for (let f = 1; f <= 5; f++) floorGroups[f].visible = true;
                if (rooftopGroup) rooftopGroup.visible = true;
            } else {
                const num = Number(floorVal);
                for (let f = 1; f <= 5; f++) floorGroups[f].visible = (f === num);
                if (rooftopGroup) rooftopGroup.visible = (num === 5);

                const fy = floorGroups[num].position.y + 1.6;
                targetLookAt.set(0, fy, 0);
                targetCamPos.set(0, fy + 8.5, 20.5);
                camAnimActive = true;
            }
        }

        /**
         * ============================================================================
         * 16. TRỢ LÝ AI HR AGENT HỘI THOẠI TIẾNG VIỆT & ĐIỀU KHIỂN 3D
         * ============================================================================
         */
        const chatHistory = [];

        const SYSTEM_INSTRUCTION = `Bạn là Trợ lý AI HR Agent thông minh, thân thiện và am hiểu sâu sắc nghiệp vụ Nhân sự Việt Nam của Tòa Nhà "AI HR AGENT HUB • 5 TẦNG • 15 PHÒNG BAN".
Hãy trả lời tự nhiên, mạch lạc, thân thiện bằng tiếng Việt:
- Về tính lương tăng ca (OT): Áp dụng Điều 98 Bộ luật Lao động 2019 (ngày thường 150%, ngày nghỉ hàng tuần 200%, ngày lễ tết 300%, làm đêm cộng thêm 30%) và tính toán cụ thể ra số tiền VNĐ dễ hiểu.
- Về BHXH & Thuế TNCN: Tỷ lệ trích nộp của NLĐ là 10.5% (8% BHXH, 1.5% BHYT, 1% BHTN); giảm trừ bản thân 11 triệu/tháng, người phụ thuộc 4.4 triệu/người/tháng.
- Luôn nêu rõ tầng & phòng ban đang minh họa trực tiếp trong mô hình 3D.`;

        function trigger3DFromChatQuery(q) {
            const lower = q.toLowerCase();
            if (lower.includes('tan làm') || lower.includes('ra về') || lower.includes('xếp hàng')) {
                startEndOfDayCheckoutFlow();
            } else if (lower.includes('chấm công lại') || lower.includes('chấm lại') || lower.includes('đức huy')) {
                triggerStaffReCheckIn('duchuy');
            } else if (lower.includes('thu hà')) {
                triggerStaffReCheckIn('thuha');
            } else if (lower.includes('ngọc mai')) {
                triggerStaffReCheckIn('ngocmai');
            } else if (lower.includes('vip') || lower.includes('khách') || lower.includes('doanh nghiệp') || lower.includes('đón')) {
                const idx = Number(document.getElementById('vip-guest-select').value) || 0;
                startVipCustomerWorkflow(idx);
            } else if (lower.includes('ot') || lower.includes('tăng ca') || lower.includes('lương') || lower.includes('thuế')) {
                executeIncidentAction('minhanh', 'inc2_step4');
            } else if (lower.includes('thai sản') || lower.includes('bhxh') || lower.includes('phép')) {
                executeIncidentAction('thuha', 'inc3_step1');
            } else if (lower.includes('faceid') || lower.includes('đồng bộ') || lower.includes('lỗi')) {
                executeIncidentAction('duchuy', 'inc1_step1');
            } else {
                executeIncidentAction('hoangnam', 'inc3_step2');
            }
        }

        async function callGeminiHR(userText) {
            chatHistory.push({ role: 'user', parts: [{ text: userText }] });
            const apiKey = "";
            const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

            try {
                const res = await fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        contents: chatHistory,
                        systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] }
                    })
                });
                if (!res.ok) throw new Error('API fallback');
                const data = await res.json();
                const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
                if (text) {
                    chatHistory.push({ role: 'model', parts: [{ text }] });
                    return text;
                }
                throw new Error('Empty');
            } catch {
                return buildSmartLocalReply(userText);
            }
        }

        function buildSmartLocalReply(q) {
            const lower = q.toLowerCase();
            if (lower.includes('tan làm') || lower.includes('ra về') || lower.includes('xếp hàng')) {
                return `Mình đã kích hoạt kịch bản **Tan Làm (17:30)**! Toàn bộ 10 nhân sự Nam & Nữ từ các tầng đang di chuyển xuống Tầng 1, xếp hàng ngay ngắn trước **Cổng FaceID P102** để quét khuôn mặt check-out và chốt bảng công cuối ngày.`;
            }
            if (lower.includes('chấm công lại') || lower.includes('chấm lại') || lower.includes('đức huy')) {
                return `Mình đã điều động nhân viên ra **Cổng FaceID P102 (Tầng 1)** để quét khuôn mặt chấm công bổ sung (+0.5 công)! Dữ liệu tự động bắn qua trục cáp quang lên **Tầng 2** và **Động cơ Tính Lương P401 (Tầng 4)** cập nhật lại thực lĩnh ngay lập tức.`;
            }
            if (lower.includes('vip') || lower.includes('khách') || lower.includes('doanh nghiệp') || lower.includes('đón')) {
                return `Mình vừa kích hoạt quy trình **Đón Khách Doanh Nghiệp (VIP) 7 Bước** trực tiếp trên mô hình 3D!\nXe VIP cập bến trước sảnh Tầng 1, **Lễ tân Lan (P101)** chào đón & cấp thẻ VIP phát sáng, sau đó khách trải nghiệm **FaceID P102**, **Kiosk P103**, lên **AI RAG P302 (T3)**, **Tính lương OT P401 (T4)** và ký kết hợp đồng cùng **CEO Minh tại P503 (T5)**!`;
            }
            if (lower.includes('ot') || lower.includes('tăng ca') || lower.includes('lương')) {
                return `Theo Điều 98 Bộ luật Lao động 2019, hệ số tiền lương làm thêm giờ (OT) là:\n• Ngày thường: **150%**\n• Ngày nghỉ hàng tuần (Thứ 7 / CN): **200%**\n• Ngày nghỉ lễ, tết: **300%**\n\nVới mức lương **20.000.000đ/tháng** (176 giờ → **113.636đ/giờ**), tăng ca **12 giờ ngày lễ (300%)** nhận thêm:\n113.636đ × 300% × 12h = **4.090.909 VNĐ**.\n\nTrên mô hình 3D, **Trưởng nhóm Minh Anh (Tầng 4 • P401)** đang gõ phím chạy Động cơ tính lương minh họa cho bạn!`;
            }
            return `Mình đã tiếp nhận yêu cầu của bạn! Hệ thống **AI HR Agent Hub (5 Tầng • 15 Phòng Ban)** đang điều phối dữ liệu qua lõi **AI Orchestrator P302 (Tầng 3)** để phản hồi chính xác nghiệp vụ nhân sự.`;
        }

        function formatChatHTML(text) {
            return text
                .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
                .replace(/\*\*(.*?)\*\*/g, '<strong class="text-amber-300">$1</strong>')
                .replace(/\n/g, '<br>');
        }

        async function handleSendChat(text) {
            const box = document.getElementById('chat-messages');
            const btn = document.getElementById('chat-submit-btn');

            const uDiv = document.createElement('div');
            uDiv.className = 'flex justify-end';
            uDiv.innerHTML = `<div class="px-3 py-2 rounded-2xl rounded-tr-none bg-teal-600 text-white font-medium max-w-[85%] shadow">${formatChatHTML(text)}</div>`;
            box.appendChild(uDiv);
            box.scrollTop = box.scrollHeight;
            btn.disabled = true;

            const reply = await callGeminiHR(text);
            btn.disabled = false;

            const bDiv = document.createElement('div');
            bDiv.className = 'flex items-start gap-2';
            bDiv.innerHTML = `
                <div class="w-6 h-6 rounded-lg bg-amber-400 text-slate-950 flex items-center justify-center font-black text-[10px] shrink-0 mt-0.5">AI</div>
                <div class="p-2.5 rounded-2xl rounded-tl-none bg-stone-800 text-amber-50 leading-relaxed max-w-[88%]">
                    ${formatChatHTML(reply)}
                </div>
            `;
            box.appendChild(bDiv);
            box.scrollTop = box.scrollHeight;

            trigger3DFromChatQuery(text);
        }

        /**
         * ============================================================================
         * 17. TƯƠNG TÁC CHUỘT, PHÍM TẮT (H / ESC / SPACE) & VÒNG LẶP RENDER 60FPS
         * ============================================================================
         */
        function onPointerDown(e) {
            pointerDownPos.x = e.clientX;
            pointerDownPos.y = e.clientY;
        }

        function onPointerUp(e) {
            if (Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y) > 6) return;

            mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
            mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;

            raycaster.setFromCamera(mouse, camera);
            const visibleHitboxes = Object.values(roomMeshes).filter(m =>
                m.parent && m.parent.visible && m.parent.parent && m.parent.parent.visible
            );
            const hits = raycaster.intersectObjects(visibleHitboxes, false);

            if (hits.length > 0 && hits[0].object.userData.roomId) {
                focusRoom(hits[0].object.userData.roomId);
            } else if (selectedRoomId !== null) {
                exitRoomInspection();
            }
        }

        function toggleCleanPresentationUI() {
            const isClean = document.body.classList.toggle('ui-clean');
            document.getElementById('btn-restore-ui').classList.toggle('hidden', !isClean);
        }

        function setupUIEvents() {
            window.addEventListener('keydown', (e) => {
                if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
                if (e.key === 'Escape') {
                    if (!document.getElementById('payroll-modal').classList.contains('hidden')) {
                        document.getElementById('payroll-modal').classList.add('hidden');
                    } else if (selectedRoomId !== null) {
                        exitRoomInspection();
                    }
                } else if (e.key === 'h' || e.key === 'H') {
                    toggleCleanPresentationUI();
                } else if (e.key === 'ArrowRight' && autoTourState) {
                    applyAutoTourStop(autoTourState.idx + 1);
                }
            });

            document.getElementById('btn-hide-ui').addEventListener('click', toggleCleanPresentationUI);
            document.getElementById('btn-restore-ui').addEventListener('click', toggleCleanPresentationUI);

            // Bảng Công & Lương Modal
            const openPayrollModal = () => {
                renderPayrollTable();
                document.getElementById('payroll-modal').classList.remove('hidden');
            };
            document.getElementById('top-payroll-modal-btn').addEventListener('click', openPayrollModal);
            document.getElementById('sidebar-payroll-btn').addEventListener('click', openPayrollModal);
            document.getElementById('close-payroll-modal').addEventListener('click', () => {
                document.getElementById('payroll-modal').classList.add('hidden');
            });
            document.getElementById('modal-recalc-all-btn').addEventListener('click', () => {
                document.getElementById('payroll-modal').classList.add('hidden');
                executeIncidentAction('minhanh', 'inc2_step4');
            });

            // Tan Làm & Bắt Đầu Ca Mới
            document.getElementById('top-checkout-btn').addEventListener('click', startEndOfDayCheckoutFlow);
            document.getElementById('sidebar-checkout-btn').addEventListener('click', startEndOfDayCheckoutFlow);
            document.getElementById('sidebar-newshift-btn').addEventListener('click', resetAllStaffToAmbient);
            document.getElementById('btn-end-checkout-reset').addEventListener('click', resetAllStaffToAmbient);

            // Auto Tour Thuyết Trình
            document.getElementById('top-autotour-btn').addEventListener('click', startAutoTour);
            document.getElementById('autotour-next-btn').addEventListener('click', () => {
                if (autoTourState) applyAutoTourStop(autoTourState.idx + 1);
            });
            document.getElementById('autotour-stop-btn').addEventListener('click', stopAutoTour);

            // Quán Trà Đá Bà Ba
            document.getElementById('btn-focus-trada').addEventListener('click', () => {
                if (selectedRoomId !== null) exitRoomInspection();
                setFloorFilter('all');
                targetLookAt.set(TRADA_POS.x, 0.8, TRADA_POS.z);
                targetCamPos.set(TRADA_POS.x + 2.8, 4.5, TRADA_POS.z + 8.5);
                camAnimActive = true;
            });

            // Khách VIP
            const launchVip = () => {
                const idx = Number(document.getElementById('vip-guest-select').value) || 0;
                startVipCustomerWorkflow(idx);
            };
            document.getElementById('top-vip-launch-btn').addEventListener('click', launchVip);
            document.getElementById('sidebar-vip-launch-btn').addEventListener('click', launchVip);

            document.getElementById('vip-stop-btn').addEventListener('click', stopVipWorkflowAndReset);
            document.getElementById('vip-next-step-btn').addEventListener('click', () => {
                if (simulationMode === 'VIP_FLOW' && vipWorkflowState && !vipWorkflowState.completed) {
                    runVipStep(vipWorkflowState.stepIndex + 1);
                }
            });

            document.querySelectorAll('.left-tab-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const t = btn.dataset.lefttab;
                    document.querySelectorAll('.left-tab-btn').forEach(b => {
                        b.className = (b.dataset.lefttab === t)
                            ? 'left-tab-btn active py-1.5 px-1 rounded-lg text-[10px] font-extrabold bg-teal-600 text-white shadow transition'
                            : 'left-tab-btn py-1.5 px-1 rounded-lg text-[10px] font-bold hover:bg-amber-900/15 transition';
                    });
                    ['incidents', 'staff', 'rooms'].forEach(panel => {
                        document.getElementById(`tab-panel-${panel}`).classList.toggle('hidden', panel !== t);
                    });
                });
            });

            document.getElementById('close-staff-card').addEventListener('click', () => {
                selectedStaffId = null;
                document.getElementById('active-staff-card').classList.add('hidden');
                Object.values(staffControllers).forEach(s => s.bubble.classList.remove('selected'));
            });

            document.getElementById('stop-incident-btn').addEventListener('click', resetAllStaffToAmbient);

            document.getElementById('btn-exit-inspect').addEventListener('click', exitRoomInspection);
            document.getElementById('btn-toggle-diorama').addEventListener('click', () => {
                if (!selectedRoomId) return;
                isSingleRoomDiorama = !isSingleRoomDiorama;
                updateDioramaButtonUI();
                const room = ROOMS_DATA.find(r => r.id === selectedRoomId);
                if (room) applyInspectionCutaway(room);
            });

            document.querySelectorAll('.cam-angle-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    if (!selectedRoomId) return;
                    const room = ROOMS_DATA.find(r => r.id === selectedRoomId);
                    if (room) setRoomCameraAngle(room, btn.dataset.angle);
                });
            });

            document.getElementById('inspect-prev-btn').addEventListener('click', () => {
                if (!selectedRoomId) return;
                const idx = ROOMS_DATA.findIndex(r => r.id === selectedRoomId);
                focusRoom(ROOMS_DATA[(idx - 1 + ROOMS_DATA.length) % ROOMS_DATA.length].id, true);
            });

            document.getElementById('inspect-next-btn').addEventListener('click', () => {
                if (!selectedRoomId) return;
                const idx = ROOMS_DATA.findIndex(r => r.id === selectedRoomId);
                focusRoom(ROOMS_DATA[(idx + 1) % ROOMS_DATA.length].id, true);
            });

            document.querySelectorAll('.floor-btn').forEach(btn => {
                btn.addEventListener('click', () => setFloorFilter(btn.dataset.floor));
            });

            const btnBubbles = document.getElementById('btn-toggle-bubbles');
            btnBubbles.addEventListener('click', () => {
                showStaffBubbles = !showStaffBubbles;
                btnBubbles.querySelector('span').textContent = showStaffBubbles ? 'Nhãn NV: BẬT' : 'Nhãn NV: TẮT';
                btnBubbles.className = showStaffBubbles
                    ? 'px-2.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 bg-teal-600 text-white shadow transition'
                    : 'px-2.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1 bg-amber-900/10 transition';
            });

            const btnFollow = document.getElementById('btn-follow-cam');
            btnFollow.addEventListener('click', () => {
                autoFollowCam = !autoFollowCam;
                btnFollow.querySelector('span').textContent = autoFollowCam ? 'Theo Dõi 3D: BẬT' : 'Theo Dõi 3D: TẮT';
                btnFollow.className = autoFollowCam
                    ? 'px-2.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 bg-emerald-600 text-white shadow transition'
                    : 'px-2.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1 bg-amber-900/10 transition';
            });

            const btnExplode = document.getElementById('btn-explode');
            btnExplode.addEventListener('click', () => {
                if (selectedRoomId !== null) exitRoomInspection();
                isExploded = !isExploded;
                btnExplode.classList.toggle('bg-amber-500', isExploded);
                btnExplode.classList.toggle('text-slate-950', isExploded);
                targetCamPos.set(-1.5, isExploded ? 23.0 : 17.5, isExploded ? 49.0 : 44.5);
                targetLookAt.set(-1.0, isExploded ? 13.5 : 8.8, 2.5);
                camAnimActive = true;
            });

            document.getElementById('btn-theme').addEventListener('click', () => {
                isNightMode = !isNightMode;
                document.body.classList.toggle('night-mode', isNightMode);
                document.body.classList.toggle('studio-mode', !isNightMode);
                document.getElementById('theme-label').textContent = isNightMode ? 'Ban Ngày' : 'Phố Lên Đèn';

                const bg = isNightMode ? 0x0b1120 : 0xe8dcc8;
                scene.background = new THREE.Color(bg);
                scene.fog.color.setHex(bg);
                renderer.setClearColor(bg, 1);

                skyDome.material.map = createSkyTexture(isNightMode);
                skyDome.material.needsUpdate = true;
                sunDisc.material.color.setHex(isNightMode ? 0xfef08a : 0xfde68a);
                groundPlane.material.color.setHex(isNightMode ? 0x111827 : 0xc9b99f);

                hemiLight.intensity = isNightMode ? 0.45 : 0.68;
                dirLight.intensity = isNightMode ? 0.42 : 0.92;
                streetLampBulbs.forEach(b => {
                    b.emissiveIntensity = isNightMode ? 1.2 : 0.25;
                });
                neighborhoodWindowMats.forEach(w => {
                    w.emissiveIntensity = isNightMode ? 0.62 : 0.12;
                });
            });

            document.getElementById('btn-reset').addEventListener('click', () => {
                if (selectedRoomId !== null) exitRoomInspection();
                else {
                    setFloorFilter('all');
                    targetCamPos.copy(defaultCamPos);
                    targetLookAt.copy(defaultTarget);
                    camAnimActive = true;
                }
            });

            document.getElementById('close-drawer').addEventListener('click', closeRoomDrawer);
            document.getElementById('drawer-prev-room').addEventListener('click', () => {
                if (!selectedRoomId) return;
                const idx = ROOMS_DATA.findIndex(r => r.id === selectedRoomId);
                focusRoom(ROOMS_DATA[(idx - 1 + ROOMS_DATA.length) % ROOMS_DATA.length].id, true);
            });
            document.getElementById('drawer-next-room').addEventListener('click', () => {
                if (!selectedRoomId) return;
                const idx = ROOMS_DATA.findIndex(r => r.id === selectedRoomId);
                focusRoom(ROOMS_DATA[(idx + 1) % ROOMS_DATA.length].id, true);
            });

            const chatDock = document.getElementById('chat-dock');
            const chatBody = document.getElementById('chat-body');
            document.getElementById('btn-toggle-chat').addEventListener('click', () => {
                chatDock.classList.toggle('hidden');
                chatBody.classList.remove('hidden');
                if (!chatDock.classList.contains('hidden')) {
                    document.getElementById('chat-input').focus();
                }
            });
            document.getElementById('btn-minimize-chat').addEventListener('click', () => {
                chatBody.classList.toggle('hidden');
            });
            document.getElementById('btn-close-chat').addEventListener('click', () => {
                chatDock.classList.add('hidden');
            });

            document.querySelectorAll('.preset-q').forEach(btn => {
                btn.addEventListener('click', () => handleSendChat(btn.textContent.trim()));
            });

            document.getElementById('chat-form').addEventListener('submit', (e) => {
                e.preventDefault();
                const inp = document.getElementById('chat-input');
                const txt = inp.value.trim();
                if (!txt) return;
                inp.value = '';
                handleSendChat(txt);
            });
        }

        function onWindowResize() {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        }

        function updateArticulatedHumanRig(actor, dt, elapsed) {
            const t = elapsed + actor.phase;

            if (!actor.inElevator) {
                const isOutsideGround = (actor.root.position.z > 3.6);
                const targetY = isOutsideGround ? -0.32 : getFloorElevation(actor.currentFloor);
                actor.root.position.y += (targetY - actor.root.position.y) * 0.2;
            }

            if (actor.activeRing && actor.activeRing.visible) {
                actor.activeRing.rotation.z = elapsed * 2.5;
                actor.activeRing.scale.setScalar(1 + Math.sin(elapsed * 5) * 0.1);
            }

            if (actor.waypoints.length > 0) {
                const wp = actor.waypoints[0];
                const dx = wp.x - actor.root.position.x;
                const dz = wp.z - actor.root.position.z;
                const dist = Math.hypot(dx, dz);

                if (dist < 0.08) {
                    actor.root.position.x = wp.x;
                    actor.root.position.z = wp.z;
                    actor.waypoints.shift();
                    if (actor.waypoints.length === 0 && actor.onArrive) {
                        const cb = actor.onArrive;
                        actor.onArrive = null;
                        cb();
                    }
                } else {
                    const speed = (simulationMode !== 'AMBIENT') ? 3.5 : 2.35;
                    actor.root.position.x += (dx / dist) * speed * dt;
                    actor.root.position.z += (dz / dist) * speed * dt;
                    actor.root.rotation.y = Math.atan2(dx, dz);

                    const swing = Math.sin(elapsed * (simulationMode !== 'AMBIENT' ? 10.5 : 8.5)) * 0.46;
                    actor.leftThighPivot.rotation.x = swing;
                    actor.rightThighPivot.rotation.x = -swing;
                    actor.leftShinPivot.rotation.x = 0;
                    actor.rightShinPivot.rotation.x = 0;
                    actor.leftArmPivot.rotation.x = -swing * 0.72;
                    actor.rightArmPivot.rotation.x = swing * 0.72;
                    actor.hipGroup.position.y = 0.62;
                }
            } else {
                if (actor.isSitting) {
                    actor.hipGroup.position.y = 0.45;
                    actor.leftThighPivot.rotation.x = -Math.PI / 2;
                    actor.leftShinPivot.rotation.x = Math.PI / 2;
                    actor.rightThighPivot.rotation.x = -Math.PI / 2;
                    actor.rightShinPivot.rotation.x = Math.PI / 2;
                } else {
                    actor.hipGroup.position.y = 0.62;
                    actor.leftThighPivot.rotation.x = 0;
                    actor.leftShinPivot.rotation.x = 0;
                    actor.rightThighPivot.rotation.x = 0;
                    actor.rightShinPivot.rotation.x = 0;
                }

                const act = actor.currentAnim;
                if (act === 'typing') {
                    actor.leftArmPivot.rotation.x = -0.68;
                    actor.rightArmPivot.rotation.x = -0.68;
                    actor.leftForearmPivot.rotation.x = -0.45 + Math.sin(elapsed * 15) * 0.15;
                    actor.rightForearmPivot.rotation.x = -0.45 + Math.cos(elapsed * 15) * 0.15;

                    if (!actor.isVip) {
                        actor.codeBurstCooldown -= dt;
                        if (actor.codeBurstCooldown <= 0) {
                            actor.codeBurstCooldown = 2.4;
                            spawnCodeBurst(
                                actor.root.position.x,
                                actor.root.position.y,
                                actor.root.position.z - 0.35,
                                TIER_COLORS[actor.currentFloor].int,
                                2
                            );
                        }
                    }
                } else if (act === 'stamp') {
                    actor.leftArmPivot.rotation.x = -0.4;
                    actor.rightArmPivot.rotation.x = -1.1 + Math.abs(Math.sin(elapsed * 4.5)) * 0.65;
                    actor.rightForearmPivot.rotation.x = -0.35;
                } else if (act === 'kiosk') {
                    actor.rightArmPivot.rotation.x = -1.18;
                    actor.rightForearmPivot.rotation.x = -0.35 + Math.sin(elapsed * 5.5) * 0.25;
                } else if (act === 'tablet') {
                    actor.leftArmPivot.rotation.x = -0.88;
                    actor.leftForearmPivot.rotation.x = -0.58;
                    actor.rightArmPivot.rotation.x = -0.82;
                    actor.rightForearmPivot.rotation.x = -0.45 + Math.sin(elapsed * 4.5) * 0.22;
                } else if (act === 'point') {
                    actor.rightArmPivot.rotation.x = -1.35 + Math.sin(elapsed * 2.8) * 0.2;
                    actor.rightForearmPivot.rotation.x = -0.2;
                } else if (act === 'consult') {
                    actor.leftArmPivot.rotation.x = -0.58 + Math.sin(elapsed * 3.2) * 0.22;
                    actor.rightArmPivot.rotation.x = -0.68 + Math.cos(elapsed * 3.2) * 0.24;
                } else {
                    actor.leftArmPivot.rotation.x = Math.sin(t * 1.6) * 0.05;
                    actor.rightArmPivot.rotation.x = -Math.sin(t * 1.6) * 0.05;
                    actor.leftForearmPivot.rotation.x = 0;
                    actor.rightForearmPivot.rotation.x = 0;
                    actor.headPivot.rotation.y = Math.sin(t * 0.9) * 0.14;
                }
            }
        }

        const clock = new THREE.Clock();

        function animate() {
            requestAnimationFrame(animate);

            const dt = Math.min(clock.getDelta(), 0.05);
            const elapsed = clock.getElapsedTime();

            // 1. Auto Tour timer
            if (autoTourState) {
                autoTourState.timer -= dt;
                if (autoTourState.timer <= 0) {
                    applyAutoTourStop(autoTourState.idx + 1);
                }
            }

            // 2. Mây trôi nhẹ, xe máy/ô tô & người đi bộ trên phố Việt Nam
            cloudsList.forEach(c => {
                c.position.x += c.userData.speed * dt;
                if (c.position.x > 80) c.position.x = -80;
            });

            vehiclesList.forEach(v => {
                v.position.x += v.userData.dir * v.userData.speed * dt;
                if (v.userData.dir > 0 && v.position.x > 80) v.position.x = -80;
                if (v.userData.dir < 0 && v.position.x < -80) v.position.x = 80;
            });

            pedestriansList.forEach(ped => {
                const u = ped.userData;
                ped.group.position.x += u.dir * u.speed * dt;
                if (u.dir > 0 && ped.group.position.x > u.maxX) {
                    u.dir = -1;
                    ped.group.rotation.y = -Math.PI / 2;
                } else if (u.dir < 0 && ped.group.position.x < u.minX) {
                    u.dir = 1;
                    ped.group.rotation.y = Math.PI / 2;
                }
                const sw = Math.sin(elapsed * 6.5 + u.phase) * 0.35;
                ped.legL.rotation.x = sw;
                ped.legR.rotation.x = -sw;
            });

            // 3. Quán Trà Đá Bà Ba & Nhân viên giải lao
            updateTeaStallAndBreakWorkers(dt, elapsed);

            // 4. Chuyển động Xe Sedan Đen VIP
            if (vipCarAnim && vipCarGroup) {
                vipCarAnim.progress = Math.min(1, vipCarAnim.progress + dt / vipCarAnim.duration);
                const ease = 1 - Math.pow(1 - vipCarAnim.progress, 3);
                vipCarGroup.position.x = vipCarAnim.startX + (vipCarAnim.targetX - vipCarAnim.startX) * ease;
                if (vipCarAnim.progress >= 1) {
                    const cb = vipCarAnim.onDone;
                    vipCarAnim = null;
                    if (cb) cb();
                }
            }

            // 5. Bung 5 tầng
            for (let f = 1; f <= 5; f++) {
                const fg = floorGroups[f];
                const extra = isExploded ? (f - 1) * 1.9 : 0;
                fg.position.y += (fg.userData.baseY + extra - fg.position.y) * 0.09;
            }
            if (rooftopGroup) {
                const roofBase = 5 * (FLOOR_H + 0.16);
                const roofExtra = isExploded ? 5 * 1.9 : 0;
                rooftopGroup.position.y += (roofBase + roofExtra - rooftopGroup.position.y) * 0.09;
            }
            if (rooftopEmblem) {
                rooftopEmblem.rotation.y = elapsed * 0.45;
            }

            // 6. Chuyển động Hologram, Pha lê RAG, Khiên Zero-Trust & Đèn Server
            animatedObjects.forEach(obj => {
                if (obj.type === 'holo') {
                    obj.r1.rotation.x = elapsed * 1.2;
                    obj.r1.rotation.y = elapsed * 0.85;
                    obj.r2.rotation.y = -elapsed * 1.25;
                    obj.core.scale.setScalar(1 + Math.sin(elapsed * 3.2) * 0.09);
                } else if (obj.type === 'crystal') {
                    obj.mesh.rotation.y = elapsed * 1.1 + obj.phase;
                    obj.mesh.position.y = 1.15 + Math.sin(elapsed * 2.5 + obj.phase) * 0.08;
                } else if (obj.type === 'shield') {
                    obj.shield.rotation.y = elapsed * 0.9;
                    obj.ring.rotation.z = elapsed * 1.4;
                } else if (obj.type === 'led') {
                    obj.mesh.material.emissiveIntensity = 0.4 + Math.abs(Math.sin(elapsed * 3.5 + obj.phase)) * 0.6;
                }
            });

            // 7. Cập nhật Hiệu ứng Hạt Dữ Liệu
            for (let i = vfxParticles.length - 1; i >= 0; i--) {
                const p = vfxParticles[i];
                if (p.type === 'fiber_pulse') {
                    p.progress += dt / p.duration;
                    if (p.progress >= 1) {
                        buildingGroup.remove(p.mesh);
                        vfxParticles.splice(i, 1);
                    } else {
                        p.mesh.position.y = p.startY + (p.endY - p.startY) * p.progress;
                        p.mesh.scale.setScalar(1 + Math.sin(p.progress * Math.PI) * 0.4);
                    }
                } else if (p.type === 'code_float') {
                    p.life -= dt;
                    p.mesh.position.y += p.vy * dt;
                    p.mesh.rotation.y += dt * 3;
                    if (p.life <= 0) {
                        buildingGroup.remove(p.mesh);
                        vfxParticles.splice(i, 1);
                    }
                } else if (p.type === 'stamp') {
                    p.life -= dt;
                    p.mesh.position.y += dt * 0.28;
                    if (p.life <= 0) {
                        buildingGroup.remove(p.mesh);
                        vfxParticles.splice(i, 1);
                    }
                }
            }

            // 8. Thang Máy Kính & 10 Nhân Sự + Khách VIP
            updateElevatorSystem(dt);

            Object.values(staffControllers).forEach(st => {
                if (simulationMode === 'AMBIENT' && st.waypoints.length === 0 && !st.inElevator && !st.isCheckedOut) {
                    st.ambientTimer -= dt;
                    if (st.ambientTimer <= 0) {
                        stepAmbientDailyRoutine(st);
                    }
                }
                if (st.root.visible) {
                    updateArticulatedHumanRig(st, dt, elapsed);
                }
            });

            if (vipGuestCtrl && vipGuestCtrl.root.visible) {
                updateArticulatedHumanRig(vipGuestCtrl, dt, elapsed);
            }

            // 9. Camera bám theo kịch bản đang chạy
            if (autoFollowCam && !selectedRoomId && !autoTourState) {
                if (simulationMode === 'VIP_FLOW') {
                    if (vipGuestCtrl && vipGuestCtrl.root.visible) {
                        const pos = vipGuestCtrl.root.position;
                        controls.target.lerp(new THREE.Vector3(pos.x, pos.y + 1.25, pos.z), 0.055);
                        camera.position.lerp(new THREE.Vector3(pos.x + 2.2, pos.y + 4.4, pos.z + 10.5), 0.055);
                        camAnimActive = false;
                    } else if (vipCarGroup && vipCarGroup.visible) {
                        const pos = vipCarGroup.position;
                        controls.target.lerp(new THREE.Vector3(pos.x, 1.2, pos.z - 2.0), 0.055);
                        camera.position.lerp(new THREE.Vector3(pos.x + 2.5, 6.2, pos.z + 12.5), 0.055);
                        camAnimActive = false;
                    }
                } else if (simulationMode === 'CHECKOUT_FLOW') {
                    controls.target.lerp(new THREE.Vector3(-1.5, 1.6, 1.0), 0.045);
                    camera.position.lerp(new THREE.Vector3(-1.5, 6.2, 14.5), 0.045);
                    camAnimActive = false;
                } else if ((simulationMode === 'INCIDENT' || simulationMode === 'RECHECKIN_FLOW') && activeActorStaffId) {
                    const actor = staffControllers[activeActorStaffId];
                    if (actor && (actor.waypoints.length > 0 || actor.currentAnim !== 'idle' || actor.inElevator)) {
                        const pos = actor.root.position;
                        controls.target.lerp(new THREE.Vector3(pos.x, pos.y + 1.15, pos.z), 0.055);
                        camera.position.lerp(new THREE.Vector3(pos.x + 1.8, pos.y + 3.8, pos.z + 8.8), 0.055);
                        camAnimActive = false;
                    }
                }
            }

            if (camAnimActive) {
                camera.position.lerp(targetCamPos, 0.08);
                controls.target.lerp(targetLookAt, 0.08);
                if (camera.position.distanceTo(targetCamPos) < 0.05 && controls.target.distanceTo(targetLookAt) < 0.05) {
                    camAnimActive = false;
                }
            }

            controls.update();
            updateFloatingLabels();
            renderer.render(scene, camera);
        }

        window.addEventListener('DOMContentLoaded', () => {
            initThree();
            setupUIEvents();
            animate();
        });
