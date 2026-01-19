# Design Document

## Overview

Tài liệu thiết kế này mô tả cách thức tạo báo cáo đồ án tốt nghiệp cho hệ thống tuyển dụng IT tích hợp NER. Báo cáo sẽ được tạo bằng cách phân tích codebase thực tế, tài liệu đặc tả, và API documentation, sau đó tổng hợp thành một báo cáo học thuật hoàn chỉnh theo cấu trúc chuẩn của các trường đại học Việt Nam.

Thiết kế tập trung vào việc tự động hóa quá trình thu thập thông tin từ nhiều nguồn (code, tài liệu, database schema) và tổng hợp thành nội dung báo cáo có cấu trúc, mạch lạc, và phản ánh đúng thực tế triển khai.

## Architecture

### High-Level Architecture

Hệ thống tạo báo cáo bao gồm các thành phần chính:

```
┌─────────────────────────────────────────────────────────────┐
│                    Report Generator                         │
│                                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Content    │  │   Section    │  │  Technical   │      │
│  │   Analyzer   │─▶│   Writer     │─▶│  Documenter  │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│         │                  │                  │             │
│         ▼                  ▼                  ▼             │
│  ┌──────────────────────────────────────────────────┐      │
│  │         Report Output (Markdown)                 │      │
│  └──────────────────────────────────────────────────┘      │
└─────────────────────────────────────────────────────────────┘
         │                  │                  │
         ▼                  ▼                  ▼
┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│  Codebase   │  │Specification│  │   Database  │
│  (backend/  │  │    Files    │  │   Schema    │
│  frontend/  │  │  (*.md)     │  │ (*.sql)     │
│  NER/)      │  │             │  │             │
└─────────────┘  └─────────────┘  └─────────────┘
```

### Component Responsibilities

1. **Content Analyzer**: Đọc và phân tích các nguồn dữ liệu
   - Đọc file markdown (PROJECT_SPECIFICATION.md, API_DOCUMENTATION.md)
   - Phân tích cấu trúc thư mục codebase
   - Trích xuất code snippets từ các file quan trọng
   - Phân tích database schema từ SQL files

2. **Section Writer**: Tạo nội dung cho từng phần báo cáo
   - Viết phần Giới thiệu dựa trên specification
   - Viết phần Cơ sở lý thuyết về công nghệ
   - Viết phần Phân tích và thiết kế từ architecture và database
   - Viết phần Triển khai từ codebase analysis
   - Viết phần Kết quả và đánh giá
   - Viết phần Kết luận

3. **Technical Documenter**: Format và tổ chức nội dung
   - Tạo mục lục (Table of Contents)
   - Đánh số chương, mục, mục con
   - Format code blocks với syntax highlighting
   - Tạo tables cho dữ liệu có cấu trúc
   - Đánh dấu vị trí cho diagrams

## Components and Interfaces

### Content Analyzer

```typescript
interface ContentAnalyzer {
  // Đọc và parse specification files
  readSpecification(path: string): SpecificationData;
  readAPIDocumentation(path: string): APIDocData;
  
  // Phân tích codebase structure
  analyzeBackendStructure(path: string): BackendStructure;
  analyzeFrontendStructure(path: string): FrontendStructure;
  analyzeNERService(path: string): NERServiceInfo;
  
  // Trích xuất code examples
  extractEntityCode(entityPath: string): CodeSnippet;
  extractServiceCode(servicePath: string): CodeSnippet;
  extractComponentCode(componentPath: string): CodeSnippet;
  
  // Phân tích database
  parseDatabaseSchema(sqlPath: string): DatabaseSchema;
}

interface SpecificationData {
  projectTitle: string;
  objectives: string[];
  technologies: Technology[];
  features: Feature[];
  userRoles: UserRole[];
}

interface BackendStructure {
  modules: Module[];
  entities: Entity[];
  services: Service[];
  controllers: Controller[];
}

interface DatabaseSchema {
  tables: Table[];
  relationships: Relationship[];
}
```

### Section Writer

```typescript
interface SectionWriter {
  // Viết các phần chính của báo cáo
  writeIntroduction(spec: SpecificationData): string;
  writeTheoreticalBackground(technologies: Technology[]): string;
  writeSystemAnalysis(spec: SpecificationData): string;
  writeSystemDesign(
    architecture: BackendStructure,
    database: DatabaseSchema
  ): string;
  writeImplementation(
    backend: BackendStructure,
    frontend: FrontendStructure,
    ner: NERServiceInfo
  ): string;
  writeResults(features: Feature[]): string;
  writeConclusion(summary: ProjectSummary): string;
}

interface Section {
  title: string;
  level: number; // 1 = chapter, 2 = section, 3 = subsection
  content: string;
  subsections?: Section[];
}
```

### Technical Documenter

```typescript
interface TechnicalDocumenter {
  // Format và tổ chức document
  generateTableOfContents(sections: Section[]): string;
  formatCodeBlock(code: string, language: string): string;
  formatTable(headers: string[], rows: string[][]): string;
  createDiagramPlaceholder(name: string, description: string): string;
  
  // Tạo document cuối cùng
  assembleReport(sections: Section[]): string;
  writeToFile(content: string, outputPath: string): void;
}
```

## Data Models

### Core Data Structures

```typescript
// Specification Data
interface Technology {
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'ai' | 'devops';
  description: string;
  version?: string;
}

interface Feature {
  name: string;
  description: string;
  userRole: 'admin' | 'employer' | 'candidate' | 'public';
  implemented: boolean;
}

interface UserRole {
  name: string;
  description: string;
  permissions: string[];
}

// Backend Structure
interface Module {
  name: string;
  path: string;
  controllers: string[];
  services: string[];
  entities: string[];
}

interface Entity {
  name: string;
  tableName: string;
  fields: Field[];
  relationships: EntityRelationship[];
}

interface Field {
  name: string;
  type: string;
  nullable: boolean;
  unique?: boolean;
}

// Database Schema
interface Table {
  name: string;
  columns: Column[];
  primaryKey: string[];
  foreignKeys: ForeignKey[];
}

interface Column {
  name: string;
  type: string;
  nullable: boolean;
  defaultValue?: string;
}

interface Relationship {
  from: string;
  to: string;
  type: 'one-to-one' | 'one-to-many' | 'many-to-many';
  foreignKey: string;
}

// Code Snippet
interface CodeSnippet {
  filePath: string;
  language: string;
  code: string;
  description: string;
  startLine?: number;
  endLine?: number;
}

// Report Structure
interface ReportSection {
  id: string;
  title: string;
  level: number;
  content: string;
  codeSnippets: CodeSnippet[];
  tables: TableData[];
  diagramPlaceholders: DiagramPlaceholder[];
  subsections: ReportSection[];
}

interface DiagramPlaceholder {
  name: string;
  description: string;
  type: 'architecture' | 'erd' | 'sequence' | 'flowchart' | 'screenshot';
}
```

## Correctness Properties

*Correctness properties là các đặc tính hoặc hành vi mà hệ thống phải đảm bảo đúng trong mọi trường hợp thực thi. Đây là cầu nối giữa đặc tả có thể đọc được bởi con người và các đảm bảo tính đúng đắn có thể kiểm chứng bằng máy.*

### Property Reflection

Sau khi phân tích prework, tôi đã xác định các nhóm properties có thể gộp lại để tránh trùng lặp:

**Nhóm 1: Content Completeness (1.1, 1.2, 1.3, 2.1-2.5, 3.1-3.7, 4.2, 4.4, 4.6, 4.9-4.10, 5.1-5.6, 6.1-6.4)**
- Tất cả các properties này đều kiểm tra xem một phần nội dung cụ thể có xuất hiện trong báo cáo hay không
- Có thể gộp thành một property tổng quát: "For any required section, the report SHALL contain that section with appropriate content"

**Nhóm 2: File Reading (10.1-10.8)**
- Các properties này đều kiểm tra việc đọc file
- Có thể gộp thành: "For any required source file, the Content_Analyzer SHALL read that file"

**Nhóm 3: Code Extraction (4.3, 4.7, 8.4)**
- Các properties này đều về trích xuất code
- Có thể gộp thành: "For any code file, extracted code SHALL match actual file content"

**Nhóm 4: Diagram Placeholders (2.6, 3.8, 5.3, 7.7)**
- Tất cả đều kiểm tra diagram placeholders
- Có thể gộp thành một property về diagram placeholder format

**Nhóm 5: Markdown Formatting (7.2, 7.4, 7.5, 7.6)**
- Các properties về format markdown
- Có thể gộp thành: "For any report element, it SHALL be formatted correctly in Markdown"

Sau khi reflection, tôi sẽ tạo các properties không trùng lặp và có giá trị kiểm thử độc lập.

### Core Properties

**Property 1: Section Completeness**
*For any* required report section (Introduction, Theoretical Background, System Analysis & Design, Implementation, Results & Evaluation, Conclusion), the generated report SHALL contain that section with all mandatory subsections.
**Validates: Requirements 1.1, 1.2, 1.3, 2.1-2.5, 3.1-3.7, 4.2, 4.6, 4.9-4.10, 5.1-5.6, 6.1-6.4**

**Property 2: Source File Reading**
*For any* required source file (PROJECT_SPECIFICATION.md, API_DOCUMENTATION.md, database.sql, backend entities, frontend components, NER service), the Content_Analyzer SHALL successfully read and parse that file.
**Validates: Requirements 10.1-10.8**

**Property 3: Code Extraction Accuracy**
*For any* code file path provided to Content_Analyzer, the extracted code snippet SHALL exactly match the content in the actual file at the specified line range.
**Validates: Requirements 4.3, 4.7, 8.4**

**Property 4: Implementation Accuracy**
*For any* feature described in the results section, that feature SHALL exist in the actual codebase (verified by presence of corresponding code files and functions).
**Validates: Requirements 8.3, 8.6**

**Property 5: Architecture Reflection**
*For any* described system architecture or module structure, it SHALL accurately reflect the actual directory structure and file organization in the codebase.
**Validates: Requirements 3.3, 4.1, 4.5, 8.5**

**Property 6: Database Schema Parsing**
*For any* SQL file provided, the Content_Analyzer SHALL extract all table definitions, columns, and relationships correctly.
**Validates: Requirements 3.5, 3.6**

**Property 7: Diagram Placeholder Format**
*For any* diagram placeholder in the report, it SHALL follow the format `[DIAGRAM: <name> - <description>]` where name and description are non-empty strings.
**Validates: Requirements 2.6, 3.8, 5.3, 7.7**

**Property 8: Markdown Formatting**
*For any* report element (headings, code blocks, tables), it SHALL be formatted according to Markdown syntax with appropriate tags (e.g., code blocks have language tags, tables have proper column separators).
**Validates: Requirements 7.2, 7.4, 7.5, 7.6**

**Property 9: Vietnamese Language**
*For any* generated text content in the report, it SHALL be written in Vietnamese (verified by language detection or character set analysis).
**Validates: Requirements 9.1**

**Property 10: Terminology Consistency**
*For any* technical term used in the report, all occurrences of that term SHALL use the same Vietnamese translation or English term consistently throughout the document.
**Validates: Requirements 9.4, 9.5**

**Property 11: User Role Completeness**
*For any* report introduction section, it SHALL mention all three user roles: Admin, Employer, and Candidate.
**Validates: Requirements 1.4**

**Property 12: Technology Coverage**
*For any* technology listed in the project specification (backend, frontend, NER), the theoretical background section SHALL include an explanation of that technology.
**Validates: Requirements 2.1, 2.2, 2.3, 2.4**

**Property 13: Code Syntax Highlighting**
*For any* code snippet included in the report, it SHALL be wrapped in a markdown code block with the appropriate language tag (typescript, python, sql, etc.).
**Validates: Requirements 4.11**



## Error Handling

### File Reading Errors

**Scenario**: Source file không tồn tại hoặc không thể đọc được

**Handling Strategy**:
- Content_Analyzer SHALL kiểm tra sự tồn tại của file trước khi đọc
- Nếu file không tồn tại, log error với đường dẫn file và tiếp tục với các file khác
- Nếu file không thể đọc (permission denied), log error và skip file đó
- Trong báo cáo, đánh dấu phần bị thiếu với placeholder: `[MISSING: <section_name> - Source file not found]`

**Example**:
```typescript
try {
  const content = await fs.readFile(filePath, 'utf-8');
  return parseContent(content);
} catch (error) {
  logger.error(`Failed to read file: ${filePath}`, error);
  return {
    error: true,
    message: `Source file not found: ${filePath}`,
    placeholder: `[MISSING: ${sectionName} - Source file not found]`
  };
}
```

### Code Parsing Errors

**Scenario**: Code file có syntax error hoặc không thể parse

**Handling Strategy**:
- Content_Analyzer SHALL sử dụng try-catch khi parse code
- Nếu parse thất bại, extract raw text thay vì parsed AST
- Log warning với file path và error message
- Vẫn include code snippet dưới dạng raw text trong báo cáo

**Example**:
```typescript
try {
  const ast = parseTypeScript(code);
  return extractStructure(ast);
} catch (error) {
  logger.warn(`Failed to parse code: ${filePath}`, error);
  return {
    raw: code,
    parsed: false,
    warning: 'Code included as raw text due to parsing error'
  };
}
```

### Database Schema Parsing Errors

**Scenario**: SQL file có syntax không chuẩn hoặc không thể parse

**Handling Strategy**:
- Content_Analyzer SHALL sử dụng SQL parser với error recovery
- Nếu parse thất bại, extract table names bằng regex
- Log warning và continue với best-effort parsing
- Trong báo cáo, note rằng schema có thể không đầy đủ

**Example**:
```typescript
try {
  const schema = parseSQLSchema(sqlContent);
  return schema;
} catch (error) {
  logger.warn(`Failed to parse SQL schema`, error);
  const tables = extractTableNamesRegex(sqlContent);
  return {
    tables,
    partial: true,
    warning: 'Schema extracted with limited information'
  };
}
```

### Missing Implementation

**Scenario**: Feature trong specification nhưng không có trong codebase

**Handling Strategy**:
- Content_Analyzer SHALL compare specification features với actual code
- Mark features as `implemented: false` nếu không tìm thấy code
- Section_Writer SHALL exclude unimplemented features từ Results section
- Có thể mention trong Limitations section

**Example**:
```typescript
function verifyFeatureImplementation(feature: Feature, codebase: Codebase): boolean {
  const hasController = codebase.controllers.some(c => 
    c.name.includes(feature.name)
  );
  const hasService = codebase.services.some(s => 
    s.name.includes(feature.name)
  );
  return hasController && hasService;
}
```

### Content Generation Errors

**Scenario**: Section_Writer không thể generate content cho một section

**Handling Strategy**:
- Section_Writer SHALL return error object với section name
- Report_Generator SHALL include placeholder trong báo cáo
- Log error với context về section và lý do thất bại
- Continue với các sections khác

**Example**:
```typescript
try {
  const content = await generateSection(sectionName, data);
  return content;
} catch (error) {
  logger.error(`Failed to generate section: ${sectionName}`, error);
  return {
    title: sectionName,
    content: `[ERROR: Failed to generate this section - ${error.message}]`,
    error: true
  };
}
```

## Testing Strategy

### Dual Testing Approach

Hệ thống sẽ được test bằng cả **unit tests** và **property-based tests**:

- **Unit tests**: Verify specific examples, edge cases, và error conditions
- **Property tests**: Verify universal properties across nhiều inputs khác nhau
- Cả hai loại tests đều cần thiết để đảm bảo comprehensive coverage

### Unit Testing

**Focus Areas**:
1. **Specific Examples**: Test với các file và codebase cụ thể
   - Test với PROJECT_SPECIFICATION.md thực tế
   - Test với database.sql thực tế
   - Test với một số entity và service files cụ thể

2. **Edge Cases**:
   - Empty files
   - Files với special characters trong tên
   - Very large files (>1MB)
   - Files với encoding khác UTF-8
   - Malformed SQL syntax
   - TypeScript code với syntax errors

3. **Error Conditions**:
   - File không tồn tại
   - Permission denied
   - Invalid file paths
   - Corrupted file content
   - Missing required sections trong specification

**Example Unit Tests**:
```typescript
describe('ContentAnalyzer', () => {
  it('should read PROJECT_SPECIFICATION.md successfully', async () => {
    const analyzer = new ContentAnalyzer();
    const spec = await analyzer.readSpecification('PROJECT_SPECIFICATION.md');
    expect(spec.projectTitle).toBeDefined();
    expect(spec.technologies.length).toBeGreaterThan(0);
  });

  it('should handle missing file gracefully', async () => {
    const analyzer = new ContentAnalyzer();
    const result = await analyzer.readSpecification('nonexistent.md');
    expect(result.error).toBe(true);
    expect(result.placeholder).toContain('MISSING');
  });

  it('should extract backend modules correctly', async () => {
    const analyzer = new ContentAnalyzer();
    const structure = await analyzer.analyzeBackendStructure('backend/src');
    expect(structure.modules).toContain('auth');
    expect(structure.modules).toContain('jobs');
    expect(structure.modules).toContain('cv');
  });
});
```

### Property-Based Testing

**Configuration**:
- Sử dụng **fast-check** library cho TypeScript
- Minimum **100 iterations** per property test
- Mỗi property test phải reference design document property

**Property Test Examples**:

```typescript
import fc from 'fast-check';

describe('Property Tests', () => {
  // Feature: graduation-thesis-report, Property 3: Code Extraction Accuracy
  it('extracted code should match actual file content', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.string(), // file path
        fc.nat(100), // start line
        fc.nat(100), // end line
        async (filePath, startLine, endLine) => {
          // Arrange: Create temp file with known content
          const expectedContent = generateRandomCode();
          await writeFile(filePath, expectedContent);
          
          // Act: Extract code
          const analyzer = new ContentAnalyzer();
          const extracted = await analyzer.extractCode(filePath, startLine, endLine);
          
          // Assert: Extracted matches actual
          const actualContent = await readFile(filePath, startLine, endLine);
          expect(extracted.code).toBe(actualContent);
        }
      ),
      { numRuns: 100 }
    );
  });

  // Feature: graduation-thesis-report, Property 7: Diagram Placeholder Format
  it('diagram placeholders should follow correct format', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1 }), // diagram name
        fc.string({ minLength: 1 }), // diagram description
        (name, description) => {
          // Act: Create placeholder
          const documenter = new TechnicalDocumenter();
          const placeholder = documenter.createDiagramPlaceholder(name, description);
          
          // Assert: Matches format
          const regex = /^\[DIAGRAM: .+ - .+\]$/;
          expect(placeholder).toMatch(regex);
          expect(placeholder).toContain(name);
          expect(placeholder).toContain(description);
        }
      ),
      { numRuns: 100 }
    );
  });

  // Feature: graduation-thesis-report, Property 8: Markdown Formatting
  it('code blocks should have language tags', () => {
    fc.assert(
      fc.property(
        fc.string(), // code content
        fc.constantFrom('typescript', 'python', 'sql', 'javascript'), // language
        (code, language) => {
          // Act: Format code block
          const documenter = new TechnicalDocumenter();
          const formatted = documenter.formatCodeBlock(code, language);
          
          // Assert: Has language tag
          expect(formatted).toMatch(/^```\w+\n/);
          expect(formatted).toContain(language);
          expect(formatted).toEndWith('```');
        }
      ),
      { numRuns: 100 }
    );
  });

  // Feature: graduation-thesis-report, Property 10: Terminology Consistency
  it('same term should have consistent translation', () => {
    fc.assert(
      fc.property(
        fc.array(fc.string({ minLength: 1 }), { minLength: 2 }), // terms
        fc.array(fc.lorem(), { minLength: 5 }), // paragraphs
        (terms, paragraphs) => {
          // Arrange: Create content with terms
          const content = paragraphs.join('\n\n');
          
          // Act: Generate report sections
          const writer = new SectionWriter();
          const sections = writer.generateSections(content, terms);
          
          // Assert: Each term used consistently
          terms.forEach(term => {
            const occurrences = extractTermOccurrences(sections, term);
            const uniqueTranslations = new Set(occurrences);
            expect(uniqueTranslations.size).toBeLessThanOrEqual(1);
          });
        }
      ),
      { numRuns: 100 }
    );
  });
});
```

### Integration Testing

**Scope**: Test toàn bộ flow từ đầu đến cuối

**Test Scenarios**:
1. **Complete Report Generation**:
   - Input: Real project files (specification, codebase, database)
   - Output: Complete report với tất cả sections
   - Verify: All required sections present, no error placeholders

2. **Partial Codebase**:
   - Input: Specification với một số features, codebase chỉ implement một phần
   - Output: Report chỉ include implemented features
   - Verify: Unimplemented features không xuất hiện trong Results

3. **Missing Files**:
   - Input: Specification nhưng thiếu một số source files
   - Output: Report với placeholders cho missing sections
   - Verify: Error handling works correctly, report vẫn được tạo

**Example Integration Test**:
```typescript
describe('Report Generation Integration', () => {
  it('should generate complete report from real project', async () => {
    // Arrange
    const generator = new ReportGenerator();
    const config = {
      specPath: 'PROJECT_SPECIFICATION.md',
      apiDocPath: 'API_DOCUMENTATION.md',
      databasePath: 'database.sql',
      backendPath: 'backend/src',
      frontendPath: 'frontend/src',
      nerPath: 'NER/app.py',
      outputPath: 'BAO_CAO_DO_AN_TOT_NGHIEP.md'
    };
    
    // Act
    await generator.generate(config);
    
    // Assert
    const report = await fs.readFile(config.outputPath, 'utf-8');
    expect(report).toContain('# Giới thiệu');
    expect(report).toContain('# Cơ sở lý thuyết');
    expect(report).toContain('# Phân tích và thiết kế hệ thống');
    expect(report).toContain('# Triển khai hệ thống');
    expect(report).toContain('# Kết quả và đánh giá');
    expect(report).toContain('# Kết luận');
    expect(report).not.toContain('[ERROR:');
    expect(report).not.toContain('[MISSING:');
  });
});
```

### Test Coverage Goals

- **Unit Test Coverage**: Minimum 80% code coverage
- **Property Test Coverage**: All 13 correctness properties must have corresponding property tests
- **Integration Test Coverage**: All major user flows (complete generation, partial generation, error handling)

### Continuous Testing

- Run unit tests on every commit
- Run property tests on every pull request
- Run integration tests before release
- Monitor test execution time (property tests có thể chậm do 100+ iterations)
