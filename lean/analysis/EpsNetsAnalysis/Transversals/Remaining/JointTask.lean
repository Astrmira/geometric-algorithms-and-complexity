module

public import EpsNetsAnalysis.Transversals.Remaining.BlockCharge

@[expose] public section
namespace EpsNets3D.Transversals.Stars
open Finset
open scoped Classical
noncomputable section

-- 强制边先行消去，任务记录剩余候选边与各自独立的局部需求。
structure Task (I : Type) where
  U : Graph I
  simple : Simple U
  needs : I → Graph I → Prop
  mono : ∀ {v S T}, needs v S → S ⊆ T → needs v T
  full : ∀ v, needs v (incident U v)

variable {I : Type} {S T K : Graph I} {v : I} {d : Task I}

def Task.serve (d : Task I) (S : Graph I) : Prop := S ⊆ d.U ∧ ∀ v, d.needs v (incident S v)
def Task.row (d : Task I) (v : I) (S : Graph I) := S ⊆ incident d.U v ∧ d.needs v S

theorem Task.exists_row (d : Task I) (v : I) : ∃ n, ∃ S, d.row v S ∧ S.card = n :=
  ⟨_,_,⟨Subset.refl _,d.full _⟩,rfl⟩

def Task.r (d : Task I) (v : I) := Nat.find (d.exists_row v)

theorem Task.best (d : Task I) (v : I) : ∃ S, d.row v S ∧ S.card = d.r v :=
  Nat.find_spec (d.exists_row v)

theorem Task.minimal (h : d.row v S) : d.r v ≤ S.card :=
  Nat.find_min' (d.exists_row v) ⟨S,h,rfl⟩

theorem Task.on_row (h : d.serve S) (v : I) : d.row v (incident S v) :=
  ⟨inc_mono h.1 v,h.2 v⟩

def Task.four (d : Task I) : Prop := ∀ v, d.r v ≤ 4
def Task.extend (d : Task I) (v : I) (K : Graph I) (n : ℕ) :=
  ∃ S, d.row v S ∧ K ⊆ S ∧ S.card = n

theorem Task.extend_test {n : ℕ} : d.extend v K n ↔
    ∃ S ∈ menus (incident d.U v) n, d.needs v S ∧ K ⊆ S ∧ S.card = n := by
  constructor
  · rintro ⟨S,⟨h,u⟩,q,e⟩
    exact ⟨S,menu_spec.mpr ⟨h,e.le⟩,u,q,e⟩
  rintro ⟨S,m,h,u,e⟩
  exact ⟨S,⟨(menu_spec.mp m).1,h⟩,u,e⟩

theorem Task.empty_row (d : Task I) (v : I) : d.extend v ∅ (d.r v) := by
  obtain ⟨S,h,q⟩ := d.best v
  exact ⟨S,h,empty_subset _,q⟩

theorem Task.smaller {n : ℕ} (h : d.extend v S n) (u : T ⊆ S) : d.extend v T n := by
  obtain ⟨X,m,q,e⟩ := h
  exact ⟨X,m,u.trans q,e⟩

def Task.good (d : Task I) (S : Graph I) :=
  ∀ v, d.extend v (incident S v) (d.r v)

theorem Task.fit (d : Task I) : Fit d.good d.U := by
  refine ⟨d.simple,?_,?_,?_⟩
  · intro v
    rw [inc_empty (by simp [vertices])]
    exact d.empty_row v
  · exact fun h u v => smaller (h v) (inc_mono u v)
  intro K S k s e v
  rcases apart_inc e v with q|q
  · rw [q]; exact k _
  rw [q]; exact s _

theorem Task.tiny (h : d.four) (a : d.good S) (v : I) : (incident S v).card ≤ 4 := by
  obtain ⟨_,_,b,e⟩ := a v
  exact (card_le_card b).trans (e.le.trans (h v))

end
end EpsNets3D.Transversals.Stars
