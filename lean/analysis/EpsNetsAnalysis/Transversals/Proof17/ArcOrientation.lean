module

public import EpsNetsAnalysis.Transversals.Proof17.DeepLine
public import EpsNetsAnalysis.Transversals.Cluster.Certificate

@[expose] public section
namespace EpsNets3D.Transversals.Records.Assign
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Cluster

abbrev Choice := Arc → Bool
abbrev Payload := Fin 72

/-- 每条边沿用基础证书的编号和首端点。第二端点取自同一张相切表。 -/
def other : Arc → Label := ![21,4,12,0,12,4,12,2,14,9,14,7,14,5,12,5,12,4,12,17,27,17,27,17,26,17,27,0,17,17,27,7,22,7,22,7,23,7,23,7,23,7,23,2,18,2,2,17,11,21,11,21,14,21]

def tip (e : Arc) (b : Bool) : Label := if b then other e else (data (key e)).pivot

def portion : Arc → Payload × Payload := ![
  (19,17),(65,62),(10,4),(57,58),(10,5),(65,64),(10,6),(63,65),(10,1),(69,61),(10,2),(66,60),(10,3),(59,66),(10,7),(61,68),(10,8),(67,70),(10,9),(26,20),(56,42),(26,21),(56,43),(26,22),(51,48),(26,23),(71,52),(44,45),(26,24),(26,25),(71,54),(0,11),(35,33),(0,12),(31,30),(0,13),(29,14),(0,15),(40,36),(0,16),(40,37),(0,18),(40,38),(0,27),(34,35),(0,28),(0,32),(30,39),(41,47),(26,46),(41,50),(26,49),(53,71),(26,55)]

def bucket (e : Arc) (b : Bool) : Payload := if b then (portion e).2 else (portion e).1

def flags : Payload → ℕ := ![
  910,48144,48160,48192,60418,60420,60424,60544,60672,60928,64512,66318,131854,262926,327793,525070,1049358,1572977,2097934,3670128,3998720,3999744,4001792,4005888,4014080,4030464,4128768,4195210,8389514,8454257,8519793,12583025,16778122,16842865,17039473,20971633,21495920,22020208,23068784,25165937,29360240,29363201,29365249,29366273,29401089,29417472,35586048,62915585,62918657,69140480,96470017,130023425,130031616,130039808,130056192,136249344,163581953,234881035,234881038,234881073,234881105,234881121,234881122,234881124,234881128,234881136,234881169,234881297,234881345,234881601,234881793,264241152]

def has (u : Payload) (i : Label) : Prop := (flags u).testBit i.val = true
instance (u : Payload) (i : Label) : Decidable (has u i) := by unfold has;infer_instance

/-- 先处理相邻的边，使得同一时刻尚有未决关联的顶点尽可能少。 -/
def order : List Arc := [6,5,2,1,17,18,9,16,15,8,7,10,13,12,11,14,23,33,28,4,24,27,52,3,0,41,51,50,21,22,53,48,49,42,19,20,29,30,26,25,46,47,34,45,43,31,32,44,36,35,40,39,37,38]

set_option maxRecDepth 12000
set_option maxHeartbeats 1600000

theorem endpoint : ∀ (e : Arc) (b : Bool), tip e b ≠ tip e (!b) ∧
    closed (key e) (tip e b) := by decide +kernel

theorem pairs_distinct : ∀ (e f : Arc) (b : Bool),
    tip e false = tip f b → tip e true = tip f (!b) → e = f := by decide +kernel

theorem labels : ∀ (e : Arc) (b : Bool) (i : Label),
    has (bucket e b) i ↔ closed (key e) i ∧ i ≠ tip e b := by decide +kernel

theorem length_six : ∀ u : Payload, (univ.filter (has u)).card = 6 := by decide +kernel

theorem total : ∀ u : Payload, ∃ (e : Arc) (b : Bool), bucket e b = u := by decide +kernel

theorem separated : ∀ u v : Payload, u ≠ v → ∃ i, has u i ∧ ¬has v i := by decide +kernel

theorem unique : order.Nodup := by decide +kernel

theorem enumerated : ∀ e : Arc, e ∈ order := by decide +kernel

end
end EpsNets3D.Transversals.Records.Assign
