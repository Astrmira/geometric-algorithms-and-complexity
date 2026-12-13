module

public import EpsNetsAnalysis.Transversals.Probability.Model

@[expose] public section

namespace EpsNets3D.Transversals.Prob
noncomputable section
open scoped Classical
open Finset


/-- 四行六点的 Pasch 配置，编号从零开始。 -/
def pattern : Finset (Triple (Fin 6)) :=
  {⟨{0,1,2},by decide⟩,⟨{0,3,4},by decide⟩,⟨{1,3,5},by decide⟩,⟨{2,4,5},by decide⟩}

def shared (j : ℕ) : ℕ := if j = 0 then 0 else if j = 1 then 3 else if j = 2 then 5 else 6

theorem pattern_four : pattern.card = 4 := by decide

theorem pattern_degree (i : Fin 6) :
    (pattern.filter fun e => i ∈ e.val).card = 2 := by
  revert i;decide

theorem pattern_sites : (pattern.biUnion Subtype.val) = univ := by decide

set_option maxRecDepth 4096 in
set_option maxHeartbeats 1200000 in
theorem pattern_sub : ∀ V ∈ pattern.powerset,
    shared V.card ≤ (V.biUnion Subtype.val).card := by
  simp only [pattern,← insert_empty_eq]
  simp only [powerset_insert,powerset_empty,forall_mem_union,forall_mem_image,
    mem_singleton,forall_eq]
  repeat' apply And.intro
  all_goals decide

variable {I : Type}

def rename (f : Fin 6 ↪ I) : Triple (Fin 6) ↪ Triple I where
  toFun e := ⟨e.val.map f,by rw [card_map,e.property]⟩
  inj' := by
    intro e d eq
    apply Subtype.ext
    exact (map_injective f) (congrArg Subtype.val eq)

def copy (f : Fin 6 ↪ I) := pattern.map (rename f)

def Pasch (F : Finset (Triple I)) := ∃ f : Fin 6 ↪ I, F = copy f

theorem rename_sites (f : Fin 6 ↪ I) (V : Finset (Triple (Fin 6))) :
    sitesOf (V.map (rename f)) = (V.biUnion Subtype.val).map f := by
  ext i
  rw [mem_sites]
  constructor
  · rintro ⟨e,he,hi⟩
    obtain ⟨d,hd,rfl⟩ := mem_map.mp he
    obtain ⟨j,hj,rfl⟩ := mem_map.mp (show i ∈ d.val.map f from hi)
    exact mem_map.mpr ⟨j,mem_biUnion.mpr ⟨d,hd,hj⟩,rfl⟩
  · intro hi
    obtain ⟨j,hj,rfl⟩ := mem_map.mp hi
    obtain ⟨d,hd,v⟩ := mem_biUnion.mp hj
    exact ⟨rename f d,mem_map.mpr ⟨d,hd,rfl⟩,mem_map.mpr ⟨j,v,rfl⟩⟩

theorem copy_sites (f : Fin 6 ↪ I) : sitesOf (copy f) = univ.map f := by
  rw [copy,rename_sites,pattern_sites]

variable {F G : Finset (Triple I)}

theorem Pasch.four (h : Pasch F) : F.card = 4 := by
  obtain ⟨f,rfl⟩ := h;rw [copy,card_map,pattern_four]

theorem Pasch.six (h : Pasch F) : (sitesOf F).card = 6 := by
  obtain ⟨f,rfl⟩ := h;rw [copy_sites,card_map,card_univ,Fintype.card_fin]

theorem Pasch.twice (h : Pasch F) (i) (hi : i ∈ sitesOf F) : deg F i = 2 := by
  obtain ⟨f,rfl⟩ := h
  rw [copy_sites] at hi
  obtain ⟨j,_,rfl⟩ := mem_map.mp hi
  have eq : ((copy f).filter (fun e => f j ∈ (triples I).row e)) =
      (pattern.filter fun e => j ∈ e.val).map (rename f) := by
    ext e
    constructor
    · intro t
      obtain ⟨a,b⟩ := mem_filter.mp t
      obtain ⟨d,m,rfl⟩ := mem_map.mp a
      exact mem_map.mpr ⟨d,mem_filter.mpr ⟨m,(mem_map' f).mp b⟩,rfl⟩
    intro t
    obtain ⟨d,m,rfl⟩ := mem_map.mp t
    obtain ⟨a,b⟩ := mem_filter.mp m
    exact mem_filter.mpr ⟨mem_map.mpr ⟨d,a,rfl⟩,mem_map.mpr ⟨j,b,rfl⟩⟩
  unfold deg Parity.degree
  rw [eq,card_map,pattern_degree]

theorem Pasch.share (h : Pasch F) (sub : G ⊆ F) :
    shared G.card ≤ (sitesOf G).card := by
  obtain ⟨f,rfl⟩ := h
  let V := pattern.filter (fun e => rename f e ∈ G)
  have eq : G = V.map (rename f) := by
    ext e
    constructor
    · intro t
      obtain ⟨d,m,rfl⟩ := mem_map.mp (sub t)
      exact mem_map.mpr ⟨d,mem_filter.mpr ⟨m,t⟩,rfl⟩
    intro t
    obtain ⟨d,m,rfl⟩ := mem_map.mp t
    exact (mem_filter.mp m).2
  rw [eq,rename_sites,card_map,card_map]
  exact pattern_sub V (mem_powerset.mpr (filter_subset _ _))

end
end EpsNets3D.Transversals.Prob
