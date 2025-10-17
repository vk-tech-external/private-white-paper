# {heading(Требования к сетям в инсталляции)[id=installation-planning-network]}

Для работы {var(sys2)} необходим набор маршрутизируемых и не маршрутизируемых сетей.

Сетевым службам нужны изолированные каналы связи, отделенные от других сетей. Такое разделение сетей помогает разделить потоки данных для обеспечения производительности и информационной безопасности {var(sys2)}.

Набор необходимых сетей перечислены в {linkto(#tab_network)[text=таблице %number]}.

{caption(Таблица {counter(table)[id=numb_tab_network]} — Сети в инсталляции)[align=right;position=above;id=tab_network;number={const(numb_tab_network)}]}
[cols="2,5,2,3", options="header"]
|===

|Название
|Описание
|Требуется маршрутизация
|Доступ

|Management
|Основная сеть управления. Используется для получения доступа администраторов к адресам Private API Loopback, а также для межкомпонентного взаимодействия
|Да
|Администраторам

|Private API Loopback
|Пул Loopback-адресов для межкомпонентного взаимодействия
|Нет
|Нет

|Public API Transport (Portal)
|Сеть для доступа пользователей к адресам Public API Loopback
|Да
|Пользователям

|Public API Loopback
|Пул Loopback-адресов для доступа пользователей
|Нет
|Пользователям

|K8s Internal
|Адреса для внутренних нужд служебного кластера Kubernetes в пределах серверов управления: подсети, которые никогда не будут конфликтовать с другими подсетями в корпоративной сети. Доступ к подам из других сервисов может быть предоставлен посредством передачи маршрутов на шлюз или выдачи адреса сервису (при возможности)
|Нет
|Нет

|Cloud Tunnel
|Транспортная сеть для VxLAN-туннелей, используется опционально
|Нет
|Нет

|Cloud External
|Сеть для взаимодействия между {var(sys5)} и внешними сетями. Может быть несколько в зависимости от требований заказчика
|Да
|Пользователям

|Ceph External
|Сеть для доступа к данным Ceph и High-IOPS
|Нет
|Нет

|Ceph Internal
|Кластерная сеть Ceph
|Нет
|Нет
|===
{/caption}

Состав сетей может меняться в зависимости от инсталляции. Например, может быть несколько сетей класса Cloud External для взаимодействия с различными производственными средами (Dev/Test/Prod). 

Сетевые схемы могут отличаться в зависимости от выделенных сетевых узлов:

* Сетевая схема без выделенных сетевых узлов ({linkto(#pic_arch_diagrams_nonet)[text=рисунок %number]}). 

{caption(Рисунок {counter(pic)[id=numb_pic_arch_diagrams_nonet]} — Сетевая схема без выделенных сетевых узлов)[align=center;position=under;id=pic_arch_diagrams_nonet;number={const(numb_pic_arch_diagrams_nonet)}]}
![Сетевая схема без выделенных сетевых узлов](./assets/3_arch_diagrams_nonet.png)
{/caption}

* Сетевая схема с выделенными сетевыми узлами ({linkto(#pic_arch_diagrams_withnet)[text=рисунок %number]}). 

{caption(Рисунок {counter(pic)[id=numb_pic_arch_diagrams_withnet]} — Схема с выделенными сетевыми узлами)[align=center;position=under;id=pic_arch_diagrams_withnet;number={const(numb_pic_arch_diagrams_withnet)}]}
![Схема с выделенными сетевыми узлами](./assets/4_arch_diagrams_withnet.png)
{/caption}
