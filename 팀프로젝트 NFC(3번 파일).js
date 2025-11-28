document.addEventListener('DOMContentLoaded', () => {
    // 1. HTML 요소들을 가져옵니다.
    const scanButton = document.getElementById('scan-button');
    const nfcTagIdInput = document.getElementById('nfc-tag-id');

    // 2. 결과 표시 영역의 요소들
    const safetyStatus = document.getElementById('safety-status');
    const safetyLastCheck = document.getElementById('safety-last-check');
    const managementStatus = document.getElementById('management-status');
    const equipmentName = document.getElementById('equipment-name');
    const skillScore = document.getElementById('skill-score');
    const skillCategory = document.getElementById('skill-category');
    const rawDataPre = document.getElementById('raw-data');
    const detailsView = document.getElementById('details-view');

    // 3. 가상 데이터 셋 
    const mockData = {
        // NFC ID: A1B2C3D4 (용접기: 양호 상태)
        'A1B2C3D4': {
            safety: '정상 (GOOD)',
            safety_class: 'management', 
            last_check: '2025-11-27',
            management: '점검 완료',
            equipment: 'TIG 용접기 #01',
            skill: '85점 (우수)',
            skill_category: '수평 필릿 용접',
            raw: { temp: '25°C', power_cycle: 120, last_user: '김철수' }
        },
        // NFC ID: E5F6G7H8 (드론: 주의/경고 상태)
        'E5F6G7H8': {
            safety: '주의 (WARNING)',
            safety_class: 'safety', 
            last_check: '2025-11-20',
            management: '배터리 교체 필요',
            equipment: '교육용 드론 #05',
            skill: '62점 (보통)',
            skill_category: '이착륙 제어',
            raw: { battery_health: '65%', total_flights: 55, last_firmware: 'V3.1' }
        }
    };

    // 4. "데이터 가져오기" 버튼 클릭 이벤트
    scanButton.addEventListener('click', () => {
        // A1B2C3D4 또는 E5F6G7H8 ID를 시뮬레이션
        const simulatedNfcId = (nfcTagIdInput.value === 'E5F6G7H8') ? 'E5F6G7H8' : 'A1B2C3D4';
        nfcTagIdInput.value = simulatedNfcId;

        // 로딩 시뮬레이션
        displayLoadingState();

        setTimeout(() => {
            const data = mockData[simulatedNfcId];
            if (data) {
                updateDisplay(data);
            } else {
                updateDisplayNotFound();
            }
        }, 1000); // 1초 지연
    });

    // 5. 로딩 상태 표시 함수
    function displayLoadingState() {
        const resultCards = document.querySelectorAll('.result-card');
        resultCards.forEach(card => card.style.backgroundColor = '#bdc3c7'); 
        safetyStatus.textContent = '...데이터 로드 중...';
        managementStatus.textContent = '...데이터 로드 중...';
        skillScore.textContent = '...데이터 로드 중...';
        detailsView.style.display = 'none';
    }

    // 6. 결과를 HTML에 업데이트하는 함수
    function updateDisplay(data) {
        const safetyCard = safetyStatus.closest('.result-card');
        // 카드 색상을 데이터에 따라 변경
        safetyCard.className = `result-card ${data.safety_class}`; 

        safetyStatus.textContent = data.safety;
        safetyLastCheck.textContent = data.last_check;
        managementStatus.textContent = data.management;
        equipmentName.textContent = data.equipment;
        skillScore.textContent = data.skill;
        skillCategory.textContent = data.skill_category;

        rawDataPre.textContent = JSON.stringify(data.raw, null, 2);
        detailsView.style.display = 'block';
    }

    // 7. 데이터를 찾지 못했을 때 표시하는 함수
    function updateDisplayNotFound() {
        // 생략: 에러 처리가 필요하면 여기에 코드를 추가합니다.
    }

    // 페이지 로드 시 기본값 설정 및 시뮬레이션 실행
    nfcTagIdInput.value = 'A1B2C3D4';
    scanButton.click(); 
});