insert into public.categorias (slug, nombre, descripcion) values
  ('antojitos', 'Antojitos', 'Para la cena, la feria o cualquier tarde.'),
  ('platos-fuertes', 'Platos fuertes', 'Almuerzos que llenan la mesa.'),
  ('dulces', 'Dulces', 'Para acompañar el café.'),
  ('bebidas', 'Bebidas', 'Frescos y atoles para toda la familia.');

insert into public.recetas (categoria_id, slug, titulo, descripcion, minutos, porciones, ingredientes, pasos)
select c.id, r.slug, r.titulo, r.descripcion, r.minutos, r.porciones, r.ingredientes, r.pasos
from (values
  ('antojitos', 'pupusas-revueltas', 'Pupusas revueltas', 'Masa de maíz rellena de chicharrón, frijoles y queso, cocida en comal.', 60, 4,
    array['3 tazas de harina de maíz', '2 ½ tazas de agua tibia', '1 taza de chicharrón molido', '1 taza de frijoles fritos', '2 tazas de quesillo rallado', 'Sal al gusto', 'Curtido y salsa de tomate para servir'],
    array['Mezcla la harina, el agua y la sal hasta tener una masa suave. Déjala reposar 10 minutos.', 'Une el chicharrón, los frijoles y el quesillo.', 'Forma una bola de masa, ahuécala, pon relleno en el centro y ciérrala.', 'Aplánala con las palmas húmedas hasta que mida un centímetro de grosor.', 'Cocínala en un comal caliente unos 4 minutos por lado.', 'Sírvela con curtido y salsa.']),
  ('antojitos', 'yuca-frita', 'Yuca frita con curtido', 'Yuca dorada por fuera y suave por dentro, con repollo encurtido.', 50, 4,
    array['1 kg de yuca pelada', 'Aceite para freír', '2 tazas de curtido', '1 taza de salsa de tomate', 'Sal al gusto'],
    array['Corta la yuca en trozos y hiérvela con sal hasta que esté suave, unos 25 minutos.', 'Escúrrela, sécala bien y quita la fibra del centro.', 'Fríela en aceite caliente hasta que dore.', 'Sírvela con curtido y salsa.']),
  ('antojitos', 'pastelitos-de-carne', 'Pastelitos de carne', 'Medias lunas de maíz con achiote, rellenas de carne y verduras.', 70, 6,
    array['3 tazas de harina de maíz', '2 ½ tazas de agua tibia', '1 cucharadita de achiote', '400 g de carne molida', '1 papa en cubos pequeños', '1 zanahoria en cubos pequeños', '½ cebolla picada', 'Aceite para freír'],
    array['Sofríe la cebolla y la carne. Añade la papa y la zanahoria y cocina hasta que estén suaves.', 'Mezcla la harina, el achiote, el agua y sal hasta formar la masa.', 'Haz tortillas delgadas, pon relleno y dóblalas por la mitad. Presiona los bordes.', 'Fríelas en aceite caliente hasta que estén crujientes.', 'Escúrrelas y sírvelas con curtido.']),
  ('platos-fuertes', 'sopa-de-res', 'Sopa de res', 'Caldo de res con verduras grandes, como el de los domingos.', 120, 6,
    array['1 kg de costilla o hueso con carne', '2 elotes en trozos', '1 yuca en trozos', '2 zanahorias', '1 güisquil en cuartos', '¼ de repollo', '1 plátano con cáscara en trozos', 'Cilantro y sal al gusto'],
    array['Cubre la carne con agua, añade sal y hierve a fuego bajo hasta que esté suave, unos 80 minutos.', 'Agrega el elote, la yuca y la zanahoria. Cocina 15 minutos.', 'Añade el güisquil, el plátano y el repollo. Cocina 15 minutos más.', 'Termina con cilantro y sirve con limón y tortillas.']),
  ('platos-fuertes', 'casamiento', 'Casamiento', 'Arroz y frijoles rojos sofritos con cebolla y chile verde.', 20, 4,
    array['2 tazas de arroz cocido', '2 tazas de frijoles rojos cocidos con un poco de caldo', '½ cebolla picada', '½ chile verde picado', '2 cucharadas de aceite', 'Sal al gusto'],
    array['Sofríe la cebolla y el chile en el aceite hasta que estén suaves.', 'Agrega los frijoles con su caldo y deja que hiervan.', 'Añade el arroz y mezcla hasta que absorba el líquido.', 'Sirve con crema, queso o plátano frito.']),
  ('platos-fuertes', 'panes-con-pollo', 'Panes con pollo', 'Pan francés con pollo en salsa, berro, pepino y rábano.', 90, 6,
    array['6 panes franceses', '1 kg de pollo en piezas', '6 tomates', '1 cebolla', '1 chile verde', '1 cucharada de relajo salvadoreño tostado', '1 manojo de berro', '1 pepino en rodajas', '4 rábanos en rodajas'],
    array['Licúa los tomates, la cebolla, el chile y el relajo.', 'Dora el pollo, cúbrelo con la salsa y cocina a fuego bajo 45 minutos.', 'Desmenuza el pollo y devuélvelo a la salsa.', 'Abre los panes y pon berro, pepino, rábano y pollo.', 'Baña con salsa y sirve de inmediato.']),
  ('dulces', 'quesadilla-salvadorena', 'Quesadilla salvadoreña', 'Pan dulce con queso duro, crema y ajonjolí.', 55, 10,
    array['2 tazas de harina de arroz', '1 ½ tazas de azúcar', '1 taza de queso duro rallado', '1 taza de crema', '½ taza de mantequilla derretida', '4 huevos', '1 cucharadita de polvo de hornear', 'Ajonjolí para decorar'],
    array['Calienta el horno a 180 °C y engrasa un molde.', 'Bate los huevos con el azúcar. Añade la crema, la mantequilla y el queso.', 'Incorpora la harina y el polvo de hornear.', 'Vierte en el molde y cubre con ajonjolí.', 'Hornea 35 minutos o hasta que un palillo salga limpio.']),
  ('dulces', 'nuegados-de-yuca', 'Nuégados de yuca', 'Bolitas de yuca fritas, bañadas en miel de panela.', 45, 6,
    array['1 kg de yuca rallada', '1 huevo', '½ cucharadita de sal', '500 g de panela', '1 taza de agua', '1 raja de canela', 'Aceite para freír'],
    array['Exprime la yuca rallada para quitarle el líquido.', 'Mézclala con el huevo y la sal. Forma bolitas.', 'Fríelas a fuego medio hasta que doren y se cocinen por dentro.', 'Hierve la panela, el agua y la canela hasta que espese.', 'Baña los nuégados con la miel.']),
  ('dulces', 'arroz-con-leche', 'Arroz con leche', 'Arroz cremoso con canela, para servir tibio o frío.', 40, 6,
    array['1 taza de arroz', '2 tazas de agua', '4 tazas de leche', '¾ de taza de azúcar', '1 raja de canela', 'Canela en polvo'],
    array['Cocina el arroz con el agua y la raja de canela hasta que se absorba el líquido.', 'Añade la leche y el azúcar.', 'Cocina a fuego bajo 20 minutos, moviendo seguido, hasta que espese.', 'Sirve con canela en polvo.']),
  ('bebidas', 'horchata-de-morro', 'Horchata de morro', 'Fresco de semilla de morro, arroz y especias.', 30, 8,
    array['1 taza de semilla de morro', '½ taza de arroz', '¼ de taza de ajonjolí', '¼ de taza de cacao en grano', '1 raja de canela', '2 litros de agua o leche', 'Azúcar al gusto'],
    array['Tuesta por separado la semilla de morro, el arroz, el ajonjolí y el cacao.', 'Muélelos con la canela hasta obtener un polvo fino.', 'Mezcla el polvo con el agua o la leche y deja reposar 10 minutos.', 'Cuela, endulza y sirve con hielo.']),
  ('bebidas', 'atol-de-elote', 'Atol de elote', 'Bebida caliente y espesa de elote tierno.', 45, 6,
    array['6 elotes tiernos', '1 litro de leche', '1 taza de agua', '¾ de taza de azúcar', '1 raja de canela', '1 pizca de sal'],
    array['Desgrana los elotes. Aparta media taza de granos y hiérvelos.', 'Licúa el resto con el agua y cuela.', 'Pon el líquido a fuego medio con la leche, el azúcar, la canela y la sal.', 'Mueve sin parar hasta que hierva y espese.', 'Sirve caliente con los granos cocidos.']),
  ('bebidas', 'fresco-de-ensalada', 'Fresco de ensalada', 'Refresco con trocitos de fruta para comer con cuchara.', 25, 8,
    array['1 piña', '2 manzanas', '2 mangos', '1 taza de marañón en trozos (opcional)', '4 naranjas', '1 ½ litros de agua', 'Azúcar y sal al gusto'],
    array['Pica en cubos muy pequeños la piña, la manzana, el mango y el marañón.', 'Exprime las naranjas y mezcla el jugo con el agua.', 'Añade la fruta, el azúcar y una pizca de sal.', 'Enfría al menos una hora y sirve con cuchara.'])
) as r (categoria, slug, titulo, descripcion, minutos, porciones, ingredientes, pasos)
join public.categorias c on c.slug = r.categoria;
