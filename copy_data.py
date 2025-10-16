import os
import shutil

# 创建数据目录
if not os.path.exists('data'):
    os.makedirs('data')

# 源数据路径
source_dir = 'datavis24/绱犳潗/'

# 要复制的文件列表
files_to_copy = [
    'USArrests.csv', 
    '2014_us_cities.csv', 
    'mpg_ggplot2.csv',
    'USArrests.xlsx', 
    'health.xlsx', 
    'population.xlsx'
]

# 复制文件
for file in files_to_copy:
    source_path = os.path.join(source_dir, file)
    dest_path = os.path.join('data', file)
    
    try:
        shutil.copy2(source_path, dest_path)
        print(f"已复制: {file}")
    except Exception as e:
        print(f"复制 {file} 时出错: {e}")

print("数据文件复制完成！")