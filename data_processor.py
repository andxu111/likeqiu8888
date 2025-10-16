import os
import shutil
import pandas as pd

# 创建数据目录
if not os.path.exists('data'):
    os.makedirs('data')

# 源数据路径
source_dir = 'datavis24/绱犳潗/'

# 处理CSV文件
csv_files = ['USArrests.csv', '2014_us_cities.csv', 'mpg_ggplot2.csv']
for file in csv_files:
    source_path = os.path.join(source_dir, file)
    dest_path = os.path.join('data', file)
    
    # 读取CSV文件
    df = pd.read_csv(source_path)
    
    # 保存为处理后的CSV文件
    df.to_csv(dest_path, index=False, encoding='utf-8')
    print(f"处理并保存: {dest_path}")

# 处理Excel文件
excel_files = ['USArrests.xlsx', 'health.xlsx', 'population.xlsx']
for file in excel_files:
    source_path = os.path.join(source_dir, file)
    base_name = os.path.splitext(file)[0]
    dest_path = os.path.join('data', f"{base_name}.csv")
    
    # 读取Excel文件
    df = pd.read_excel(source_path)
    
    # 保存为CSV文件
    df.to_csv(dest_path, index=False, encoding='utf-8')
    print(f"转换并保存: {dest_path}")

print("数据处理完成！")