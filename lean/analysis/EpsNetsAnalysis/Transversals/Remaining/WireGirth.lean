module

public import EpsNetsAnalysis.Transversals.Remaining.WireDepth

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {g : ℕ} {r y : Side g} {S : Finset (Side g)}

def start (r : Side g) := r.2.symm (blank g)

theorem start_zero (r : Side g) : depth (start r) r = 0 := by
  rw [depth,start,Equiv.apply_symm_apply]
  rfl

theorem long_route (x : Board g) {d : ℕ} (m : S.card < g) (z : d ≤ 2)
    (first : ∃ y ∈ S, depth x y = d)
    (step : ∀ y ∈ S, depth x y + 1 < 2*g → ∃ t ∈ S, depth x t = depth x y+2) :
    False := by
  have h (i : ℕ) (b : i ≤ S.card) : ∃ t ∈ S, depth x t = d+2*i := by
    induction i with
    | zero => simpa using first
    | succ i ih =>
      obtain ⟨y,f,u⟩ := ih (by omega)
      obtain ⟨t,v,w⟩ := step y f (by omega)
      exact ⟨t,v,by omega⟩
  let f : ℕ → ℕ := fun i => d+2*i
  have inj : Function.Injective f := by intro i j e; unfold f at e;omega
  have sub : (range (S.card+1)).image f ⊆ S.image (depth x) := by
    intro n k
    obtain ⟨i,b,rfl⟩ := mem_image.mp k
    exact mem_image.mpr (h i (Nat.le_of_lt_succ (mem_range.mp b)))
  have bad := (card_le_card sub).trans card_image_le
  rw [card_image_of_injective _ inj,card_range] at bad
  omega

theorem wire_rigid (g : ℕ) : Rigid (wire g) g := by
  intro S m a
  by_contra u
  obtain ⟨r,t⟩ := nonempty_iff_ne_empty.mpr u
  exact long_route (start r) m (d:=0) (by decide) ⟨r,t,start_zero r⟩
    (fun y h q => next_row _ (a y h) q)

theorem wire_boundary (r : Side g) (m : S.card < g)
    (h : ∀ y ∈ S, Active (wire g) (insert r S) y) : S = ∅ := by
  by_cases adj : ∃ a, ∃ y ∈ S, y ≠ r ∧ Uses (wire g) y (wire g r a)
  · obtain ⟨a,y,t,n,e⟩ := adj
    have p : 1 < 2*g := by omega
    have b : depth (start r) y = 2 := by
      have w := down_two (x:=start r) n e (by
        rw [start,Equiv.apply_symm_apply];simp [blank]) (by rw [start_zero];omega)
      rwa [start_zero,zero_add] at w
    exfalso
    apply long_route (start r) m (d:=2) le_rfl ⟨y,t,b⟩
    intro v l z
    obtain ⟨u,mem,k⟩ := next_row _ (h v l) z
    rcases mem_insert.mp mem with rfl|mem
    · rw [start_zero] at k;omega
    exact ⟨u,mem,k⟩
  apply wire_rigid g S m
  intro y hy
  have out (a) (k : Shared (wire g) (insert r S) y a) : Shared (wire g) S y a := by
    obtain ⟨t,u,e,b,v⟩ := k
    rcases mem_insert.mp u with rfl|u
    · exact (adj ⟨b,y,hy,e.symm,a,v.symm⟩).elim
    exact ⟨t,u,e,b,v⟩
  obtain ⟨a,b,e,k,l⟩ := h y hy
  exact ⟨a,b,e,out a k,out b l⟩

end
end EpsNets3D.Transversals.LongGap
