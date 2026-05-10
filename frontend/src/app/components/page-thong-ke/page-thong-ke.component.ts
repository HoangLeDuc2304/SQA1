import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FooterComponent } from '../footer/footer.component';
import { HeaderComponent } from '../header/header.component';
import { NavbarComponent } from '../navbar/navbar.component';

type ChecklistResult = 'Pass' | 'False' | 'NA';

interface ChecklistItem {
  itemNo: number;
  question: string;
  result: ChecklistResult;
  errorCount: number;
  note: string;
}

interface ChecklistSection {
  title: string;
  description: string;
  items: ChecklistItem[];
}

const softwareDesignItems: ChecklistItem[] = [
  {
    itemNo: 1,
    question: 'Chương trình có đáp ứng mục tiêu chương trình không?',
    result: 'Pass',
    errorCount: 0,
    note: '',
  },
  {
    itemNo: 2,
    question: 'Các hàm chung và hàm dùng chung đã được định nghĩa chưa?',
    result: 'Pass',
    errorCount: 0,
    note: '',
  },
  {
    itemNo: 3,
    question: 'Mỗi module của đặc tả yêu cầu phần mềm đã được bao gồm chưa?',
    result: 'Pass',
    errorCount: 0,
    note: '',
  },
  {
    itemNo: 4,
    question: 'Tất cả các trường hợp ngoại lệ đã được xử lý chưa?',
    result: 'False',
    errorCount: 2,
    note: 'Tài liệu chưa mô tả lỗi nhập sai dữ liệu và lỗi hệ thống',
  },
  {
    itemNo: 5,
    question: 'Thiết kế có tuân theo phương pháp thiết kế có cấu trúc không?',
    result: 'Pass',
    errorCount: 0,
    note: '',
  },
  {
    itemNo: 6,
    question: 'Có các biện pháp chống tràn dữ liệu không?',
    result: 'NA',
    errorCount: 0,
    note: 'Tài liệu không đề cập kiểm tra tràn dữ liệu',
  },
  {
    itemNo: 7,
    question: 'Đặc tả chương trình có dễ dàng triển khai lập trình không?',
    result: 'Pass',
    errorCount: 0,
    note: '',
  },
  {
    itemNo: 8,
    question: 'Các điều kiện kết thúc vòng lặp đã được xử lý đúng chưa?',
    result: 'NA',
    errorCount: 0,
    note: 'Không có mô tả code',
  },
  {
    itemNo: 9,
    question: 'Các điều kiện lồng nhau có tuân theo tiêu chuẩn không?',
    result: 'NA',
    errorCount: 0,
    note: 'Không có code chi tiết',
  },
  {
    itemNo: 10,
    question: 'Các module có độc lập và tự đủ không?',
    result: 'Pass',
    errorCount: 0,
    note: '',
  },
  {
    itemNo: 11,
    question: 'Các kế hoạch kiểm thử đã được xây dựng chưa?',
    result: 'False',
    errorCount: 1,
    note: 'Không có test plan',
  },
  {
    itemNo: 12,
    question: 'Bố cục màn hình, bố cục báo cáo và cách dùng bảng/tệp trong đặc tả chương trình có giống với đặc tả yêu cầu phần mềm không?',
    result: 'Pass',
    errorCount: 0,
    note: '',
  },
  {
    itemNo: 13,
    question: 'Các thông báo lỗi đã được định nghĩa chưa?',
    result: 'Pass',
    errorCount: 0,
    note: '',
  },
  {
    itemNo: 14,
    question: 'Đặc tả chương trình có nhất quán với logic xử lý trong đặc tả yêu cầu phần mềm không?',
    result: 'Pass',
    errorCount: 0,
    note: '',
  },
];

const databaseDesignItems: ChecklistItem[] = [
  {
    itemNo: 15,
    question: 'Mỗi thực thể đã được chuyển thành một bảng chưa?',
    result: 'Pass',
    errorCount: 0,
    note: '',
  },
  {
    itemNo: 16,
    question: 'Mỗi thuộc tính đã được ánh xạ vào một trường trong bảng dữ liệu của thực thể chưa?',
    result: 'Pass',
    errorCount: 0,
    note: '',
  },
  {
    itemNo: 17,
    question: 'Mỗi trường khóa đã được ánh xạ vào một chỉ mục chưa?',
    result: 'Pass',
    errorCount: 0,
    note: '',
  },
  {
    itemNo: 18,
    question: 'Tất cả khóa ngoại đã được chỉ định NOT NULL (nếu áp dụng) chưa?',
    result: 'Pass',
    errorCount: 0,
    note: '',
  },
  {
    itemNo: 19,
    question: 'Có quy tắc toàn vẹn dữ liệu nào vi phạm các ràng buộc toàn vẹn tham chiếu của hệ quản trị CSDL quan hệ không?',
    result: 'Pass',
    errorCount: 0,
    note: '',
  },
  {
    itemNo: 20,
    question: 'Các trigger, event, stored procedure, function và action đã được định nghĩa ở nơi hệ QTCSDL quan hệ hỗ trợ chúng chưa?',
    result: 'Pass',
    errorCount: 0,
    note: '',
  },
  {
    itemNo: 21,
    question: 'Tất cả các view có mục đích hợp lệ không?',
    result: 'Pass',
    errorCount: 0,
    note: '',
  },
  {
    itemNo: 22,
    question: 'Các view có thể cập nhật đã được thiết kế đúng chưa?',
    result: 'Pass',
    errorCount: 0,
    note: '',
  },
  {
    itemNo: 23,
    question: 'Các tham số free space đã được thiết kế tùy theo kích thước bảng và kiểu sử dụng bảng chưa? Đã chỉ định đủ free space chưa?',
    result: 'Pass',
    errorCount: 0,
    note: '',
  },
  {
    itemNo: 24,
    question: 'Các stored procedure đã được thiết kế cho các giao dịch thường xuyên thực hiện chưa?',
    result: 'Pass',
    errorCount: 0,
    note: '',
  },
  {
    itemNo: 25,
    question: 'Tất cả các truy vấn đã được phân tích để xác định những cột được dùng thường xuyên nhất trong DISTINCT, GROUP BY, ORDER BY và WHERE chưa?',
    result: 'Pass',
    errorCount: 0,
    note: '',
  },
  {
    itemNo: 26,
    question: 'Tất cả các index đã tạo đã được sử dụng chưa?',
    result: 'Pass',
    errorCount: 0,
    note: '',
  },
  {
    itemNo: 27,
    question: 'Các bottleneck để đáp ứng yêu cầu hiệu năng đã được xác định chưa?',
    result: 'Pass',
    errorCount: 0,
    note: '',
  },
  {
    itemNo: 28,
    question: 'Cơ sở dữ liệu có tự động cung cấp cơ chế locking không?',
    result: 'Pass',
    errorCount: 0,
    note: '',
  },
  {
    itemNo: 29,
    question: 'Thời gian chờ cho lock và session đã được tối ưu chưa?',
    result: 'Pass',
    errorCount: 0,
    note: '',
  },
  {
    itemNo: 30,
    question: 'Vai trò và schema đã được xác định đầy đủ để giải quyết các vấn đề bảo mật chưa?',
    result: 'Pass',
    errorCount: 0,
    note: '',
  },
  {
    itemNo: 31,
    question: 'Các quyền, thẩm quyền và kiểm soát truy cập dữ liệu, v.v. đã được triển khai chưa?',
    result: 'Pass',
    errorCount: 0,
    note: '',
  },
];

@Component({
  selector: 'app-page-thong-ke',
  standalone: true,
  imports: [CommonModule, HeaderComponent, FooterComponent, NavbarComponent],
  templateUrl: './page-thong-ke.component.html',
  styleUrls: ['./page-thong-ke.component.css']
})
export class PageThongKeComponent {
  readonly checklistSections: ChecklistSection[] = [
    {
      title: 'Checklist rà soát mô tả thiết kế phần mềm',
      description: 'Bản dịch tiếng Việt của phần checklist thiết kế phần mềm trong ảnh gốc.',
      items: softwareDesignItems,
    },
    {
      title: 'Rà soát thiết kế cơ sở dữ liệu',
      description: 'Bản dịch tiếng Việt của phần checklist thiết kế cơ sở dữ liệu trong ảnh gốc.',
      items: databaseDesignItems,
    },
  ];

  get totalItems(): number {
    return this.checklistSections.reduce(
      (sectionTotal, section) => sectionTotal + section.items.length,
      0,
    );
  }

  get passCount(): number {
    return this.countByResult('Pass');
  }

  get falseCount(): number {
    return this.countByResult('False');
  }

  get naCount(): number {
    return this.countByResult('NA');
  }

  get totalErrors(): number {
    return this.checklistSections.reduce(
      (sectionTotal, section) =>
        sectionTotal + section.items.reduce((itemTotal, item) => itemTotal + item.errorCount, 0),
      0,
    );
  }

  trackBySectionTitle(_: number, section: ChecklistSection): string {
    return section.title;
  }

  trackByItemNo(_: number, item: ChecklistItem): number {
    return item.itemNo;
  }

  private countByResult(result: ChecklistResult): number {
    return this.checklistSections.reduce(
      (sectionTotal, section) =>
        sectionTotal + section.items.filter((item) => item.result === result).length,
      0,
    );
  }
}
