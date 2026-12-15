module

public import Mathlib.LinearAlgebra.FreeModule.Finite.Matrix
public import EpsNetsAnalysis.Transversals.Proof17.Half
public import EpsNetsAnalysis.Transversals.Remaining.LayerG7

@[expose] public section
namespace EpsNets3D.Transversals.Records.Fan
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {p q i j : A} {a : Score} {S : Finset A} {k : ℕ}

def signs (v : A → Space 3) :=
  (univ : Finset (A × A)).toList.map fun e => gapAt v e.1 e.2

omit [DecidableEq A] in
theorem belongs (v : A → Space 3) (p i : A) : gapAt v p i ∈ signs v :=
  List.mem_map.mpr ⟨(p,i),mem_toList.mpr (mem_univ _),rfl⟩

omit [DecidableEq A] in
theorem score_dim : Module.finrank ℝ (⊤ : Submodule ℝ Score) = 3 := by
  rw [finrank_top,Module.finrank_linearMap,Module.finrank_self,finrank_euclideanSpace,
    Fintype.card_fin,mul_one]

omit [DecidableEq A] in
theorem reads_point (g : General v univ) (m : 4 ≤ Fintype.card A) :
    Reads (signs v) Set.univ ({0} : Set Score) := by
  intro x _ y _ e h
  change x = 0 at h
  subst x
  change y = 0
  by_contra ne
  obtain ⟨i⟩ := Fintype.card_pos_iff.mp (show 0 < Fintype.card A by omega)
  have t : univ ⊆ Flat v y (y (v i)) := by
    intro j u
    exact mem_filter.mpr ⟨u,sub_eq_zero.mp ((e _ (belongs v i j)).1.mp (map_zero _))⟩
  have b := (card_le_card t).trans (flat_size g ne _)
  rw [card_univ] at b
  omega

def wall (v : A → Space 3) (p : A) (S : Finset A) : Submodule ℝ Score :=
  ⨅ i ∈ S, (gapAt v p i).ker

omit [DecidableEq A] [Fintype A] in
theorem wall_iff : a ∈ wall v p S ↔ ∀ i ∈ S, gapAt v p i a = 0 := by
  simp [wall,Submodule.mem_iInf]

omit [DecidableEq A] in
theorem wall_read (v : A → Space 3) (p : A) (S : Finset A) :
    Reads (signs v) Set.univ (wall v p S) :=
  fun _ _ _ _ a x => wall_iff.mpr fun i t => (a _ (belongs v p i)).1.mp (wall_iff.mp x i t)

theorem wall_out (g : General v univ) (h : p ∈ S) (l : S.card ≤ 3) (u : i ∉ S) :
    ∃ a ∈ wall v p S, gapAt v p i a = 1 := by
  obtain ⟨a,t,y⟩ := shift_witness g (p:=p) (mem_insert_of_mem h : p ∈ insert i S)
    (by rw [card_insert_of_notMem u];omega) (mem_insert_self _ _) (fun e => u (e ▸ h))
  exact ⟨a,wall_iff.mpr fun j m => y j (mem_insert_of_mem m) (fun e => u (e ▸ m)),t⟩

omit [Fintype A] in
theorem wall_insert (v : A → Space 3) (p i : A) (S : Finset A) :
    wall v p (insert i S) = wall v p S ⊓ (gapAt v p i).ker := by
  ext a
  rw [wall_iff,Submodule.mem_inf,wall_iff,LinearMap.mem_ker,forall_mem_insert]
  exact and_comm

theorem wall_dim (g : General v univ) (h : p ∈ S) (l : S.card ≤ 4) :
    Module.finrank ℝ (wall v p S) + S.card = 4 := by
  induction S using Finset.strongInductionOn with
  | _ S ih =>
    by_cases t : ∃ i ∈ S, i ≠ p
    · obtain ⟨i,m,n⟩ := t
      have u := mem_erase.mpr ⟨n.symm,h⟩
      have e := card_erase_of_mem m
      obtain ⟨a,f,w⟩ := wall_out g u (by omega) (notMem_erase i S)
      have r := rank_drop (gapAt v p i) (W:=wall v p (S.erase i))
        (fun y => one_ne_zero (w.symm.trans (y f)))
      rw [← wall_insert,insert_erase m] at r
      have q := ih _ (erase_ssubset m) u (by omega)
      have : 0 < S.card := card_pos.mpr ⟨i,m⟩
      omega
    have eq : S = {p} := by
      ext i
      exact ⟨fun m => mem_singleton.mpr (by by_contra k;exact t ⟨i,m,k⟩),
        fun m => (mem_singleton.mp m).symm ▸ h⟩
    have e : wall v p {p} = ⊤ := by ext a;simp [wall_iff,shift_eq]
    rw [eq,e,score_dim,card_singleton]

theorem pencil (g : General v univ) (m : 4 ≤ Fintype.card A) (h : p ∈ S) (l : S.card = 2) :
    Pencil (wall v p S) (signs v) (gapAt v p) Sᶜ := by
  refine ⟨by have := wall_dim g h (by omega);omega,reads_point g m,wall_read ..,
    fun i _ => belongs ..,fun i t => wall_out g h (by omega) (mem_compl.mp t),?_,?_⟩
  · intro i hi j hj ne r s
    have a := mem_compl.mp hi
    have b := mem_compl.mp hj
    obtain ⟨x,k,t⟩ := wall_out g (i:=i) (p:=p) (mem_insert_of_mem h : p ∈ insert j S)
      (by rw [card_insert_of_notMem b,l]) (by simp [ne,a])
    obtain ⟨y,f,w⟩ := wall_out g (i:=j) (p:=p) (mem_insert_of_mem h : p ∈ insert i S)
      (by rw [card_insert_of_notMem a,l]) (by simp [ne.symm,b])
    rw [wall_insert,Submodule.mem_inf,LinearMap.mem_ker] at k f
    refine ⟨r • x + s • y,(wall v p S).add_mem ((wall v p S).smul_mem _ k.1)
      ((wall v p S).smul_mem _ f.1),?_,?_⟩ <;> simp [k.2,t,w,f.2]
  intro i hi j hj ne x hx ti tj
  by_contra e
  have k : insert i (insert j S) ⊆ Flat v x (x (v p)) := by
    intro z u
    refine mem_filter.mpr ⟨mem_univ _,sub_eq_zero.mp ?_⟩
    rcases mem_insert.mp u with rfl|b
    · exact ti
    rcases mem_insert.mp b with rfl|d
    · exact tj
    exact wall_iff.mp hx z d
  have f := (card_le_card k).trans (flat_size g e _)
  rw [card_insert_of_notMem (by simp [ne,mem_compl.mp hi]),
    card_insert_of_notMem (mem_compl.mp hj),l] at f
  omega

end
end EpsNets3D.Transversals.Records.Fan
