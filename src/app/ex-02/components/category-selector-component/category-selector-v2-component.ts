import { NgClass } from "@angular/common"
import { Component, inject } from "@angular/core"
import { TaskV2Service } from "../../services/task-v2-service"
import { CategoryV2 } from "../../interfaces/task-v2.interface"

@Component({
  selector: 'app-category-selector-component',
  imports: [NgClass],
  templateUrl: './category-selector-v2-component.html',
  styles: [`
    :host { display: block; }
    .category-filter {
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 12px;
      background: #fff;
      border-radius: 8px;
      border: 1px solid #e5e7eb;
    }
    .filter-label {
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      color: #9ca3af;
      letter-spacing: 0.5px;
      margin-bottom: 4px;
    }
    button {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 12px;
      border: none;
      background: transparent;
      border-radius: 6px;
      cursor: pointer;
      font-size: 13px;
      color: #4b5563;
      text-align: left;
      transition: all 0.15s ease;
    }
    button:hover { background: #f3f4f6; }
    button.active { background: #1f2937; color: #fff; }
    button.active .count { color: #9ca3af; }
    .count { font-size: 12px; color: #9ca3af; }
  `],
})
export class CategorySelectorV2Component {
  private taskService = inject(TaskV2Service)

  selectedCategory = this.taskService.selectedCategory
  counterTaskByCategory = this.taskService.counterTaskByCategory
  
  categories: CategoryV2[] = ['General', 'Estudio' , 'Personal', 'Trabajo', 'Urgente']

  onSelectCategory = (category: string): void =>{
    this.taskService.setCategory(category)
  }
}
